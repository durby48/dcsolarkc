import { NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { validateQuoteInput } from "@/lib/validation";
import { sendNotificationEmail, escapeHtml } from "@/lib/email";
import { rateLimit } from "@/lib/rateLimit";
import { randomUUID } from "node:crypto";
import { sanitizeAttribution, type LeadAttribution } from "@/lib/attribution";
import { buildSmsConsentFields } from "@/lib/smsConsent";
import { honeypotTripped, turnstileEnforced, verifyTurnstile } from "@/lib/turnstile";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// One sentence for every anti-abuse rejection. A bot must not learn which
// check it failed; a person just sees "try again" and the widget re-issues
// a token.
const REJECTED = "We couldn't submit your request. Please try again.";

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const rl = rateLimit(`quote:${ip}`);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Too many requests — please try again later." },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } }
    );
  }

  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid request body." },
      { status: 400 }
    );
  }

  // ---- anti-abuse, all BEFORE anything is stored or emailed ---------------
  // Order: honeypot (free) → Turnstile (one round trip to Cloudflare). Every
  // historical submission through this form was a bot; see docs in the app
  // repo, docs/LEAD_INTAKE.md §8. A rejection here means no quote_requests
  // row, therefore no CRM lead and no notification to Devon.
  if (honeypotTripped(raw)) {
    console.warn("quote rejected: honeypot", { ip });
    return NextResponse.json({ ok: false, message: REJECTED }, { status: 400 });
  }
  const turnstile = await verifyTurnstile(
    (raw as Record<string, unknown> | null)?.turnstile_token,
    ip !== "unknown" ? ip : null,
  );
  if (!turnstile.ok) {
    console.warn("quote rejected: turnstile", { ip, reason: turnstile.reason });
    return NextResponse.json({ ok: false, message: REJECTED }, { status: 400 });
  }
  if (turnstile.skipped && process.env.NODE_ENV === "production") {
    console.warn("TURNSTILE_SECRET_KEY not set — quote form is running on honeypot + rate limit only.");
  }

  const result = validateQuoteInput(raw);
  if (!result.valid || !result.data) {
    return NextResponse.json(
      { ok: false, message: "Please fix the highlighted fields.", errors: result.errors },
      { status: 422 }
    );
  }

  // The checkbox's raw boolean is the only client-supplied consent signal;
  // everything else (timestamp, source, disclosure version) is computed here
  // so it can never be spoofed by the request body. See lib/smsConsent.ts.
  const { sms_consent: consentGiven, ...quoteFields } = result.data;
  const userAgent = request.headers.get("user-agent");
  const smsConsentFields = buildSmsConsentFields(consentGiven ?? false, {
    ip: ip !== "unknown" ? ip : null,
    userAgent,
  });

  // Where the visitor came from (UTM tags, ad click ids). Client-supplied, so
  // only the known keys survive, strings only, 300 characters each.
  const attribution = sanitizeAttribution(
    (raw as Record<string, unknown> | null)?.attribution,
  );

  try {
    const supabase = getSupabaseServerClient();
    // Our own id, so the row can be found again without needing SELECT rights
    // on the insert itself.
    const quoteId = randomUUID();
    const { error } = await supabase
      .from("quote_requests")
      .insert({ id: quoteId, ...quoteFields, ...smsConsentFields, status: "new" });

    if (error) {
      console.error("quote insert failed", error.code ?? "unknown");
      return NextResponse.json(
        { ok: false, message: "We couldn't save your request. Please try again or call us directly." },
        { status: 500 }
      );
    }

    if (attribution) await attachAttribution(supabase, quoteId, attribution);

    const q = result.data;
    await sendNotificationEmail({
      subject: `New solar quote request — ${q.name}`,
      replyTo: q.email,
      html: `
        <h2>New quote request — DC Solar KC</h2>
        <table cellpadding="6" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">
          <tr><td><strong>Name</strong></td><td>${escapeHtml(q.name)}</td></tr>
          <tr><td><strong>Email</strong></td><td>${escapeHtml(q.email)}</td></tr>
          <tr><td><strong>Phone</strong></td><td>${escapeHtml(q.phone)}</td></tr>
          <tr><td><strong>Property address</strong></td><td>${escapeHtml(q.address)}</td></tr>
          <tr><td><strong>Service</strong></td><td>${escapeHtml(q.service_type)}</td></tr>
          <tr><td><strong>Property type</strong></td><td>${escapeHtml(q.property_type)}</td></tr>
          <tr><td><strong>Insurance claim?</strong></td><td>${q.is_insurance_claim ? "Yes" : "No"}</td></tr>
          <tr><td valign="top"><strong>Message</strong></td><td>${escapeHtml(q.message)}</td></tr>
        </table>
      `,
    });
  } catch (err) {
    console.error(
      "quote submission failed",
      (err as { code?: string } | null)?.code ?? "unknown"
    );
    return NextResponse.json(
      { ok: false, message: "Quote service is not configured. Please call or email us directly." },
      { status: 500 }
    );
  }

  // Only mention texting when the visitor actually opted in — never imply
  // SMS enrollment from a phone number or an unchecked box.
  const confirmationMessage = consentGiven
    ? "Thanks! We received your request and may follow up by text, phone, or email shortly."
    : "Thanks! We received your request and will be in touch shortly.";

  return NextResponse.json(
    { ok: true, message: confirmationMessage },
    { status: 201 }
  );
}

/**
 * Stores the visit's source on the CRM lead this quote created. The AFTER
 * INSERT trigger quote_requests_intake has already run intake_lead and written
 * quote_requests.lead_id, so the lead is looked up from there. Only fills an
 * empty attribution (first touch wins when intake_lead matched an existing
 * lead). Needs the service role key; any failure is logged and ignored, the
 * visitor's request is already saved.
 */
async function attachAttribution(
  supabase: ReturnType<typeof getSupabaseServerClient>,
  quoteId: string,
  attribution: LeadAttribution,
) {
  if (!process.env.SUPABASE_SERVICE_ROLE_KEY) {
    console.warn("lead attribution skipped: no service role key");
    return;
  }
  try {
    const { data: quote, error: readErr } = await supabase
      .from("quote_requests")
      .select("lead_id")
      .eq("id", quoteId)
      .maybeSingle();
    if (readErr) {
      console.error("lead attribution: quote read failed", readErr.code ?? "unknown");
      return;
    }
    const leadId = quote?.lead_id;
    if (!leadId) return; // intake skipped or failed; nothing to tag
    const { error: updErr } = await supabase
      .from("leads")
      .update({ attribution })
      .eq("id", leadId)
      .is("attribution", null);
    if (updErr) console.error("lead attribution: update failed", updErr.code ?? "unknown");
  } catch (err) {
    console.error("lead attribution failed", (err as { code?: string } | null)?.code ?? "unknown");
  }
}

/** Lets a health check (and tests) see whether the challenge is enforced. */
export async function GET() {
  return NextResponse.json({ ok: true, turnstile: turnstileEnforced() ? "enforced" : "not-configured" });
}
