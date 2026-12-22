"use client";

import { useState, type FormEvent } from "react";

import { Turnstile, TURNSTILE_SITE_KEY } from "@/components/Turnstile";
import { HONEYPOT_FIELD } from "@/lib/turnstile";
import { readStoredAttribution } from "@/lib/attribution";

const serviceOptions = [
  "Residential Solar Installation",
  "Commercial Solar Installation",
  "Solar Removal & Reinstall (Roofing)",
  "Insurance Claim Restoration",
  "Repair / Maintenance",
  "Other",
];

const propertyOptions = ["Residential", "Commercial", "Other"];

type Status = "idle" | "submitting" | "success" | "error";

const inputClasses =
  "w-full rounded-xl border border-hairline bg-surface px-4 py-3 text-ink placeholder-muted/70 shadow-sm outline-none transition focus:border-evergreen focus:ring-2 focus:ring-evergreen/25";
const labelClasses = "mb-1.5 block text-sm font-medium text-ink";

// Tells Google Tag Manager that a quote request was saved, so Google Ads can
// count the lead. Event name only: the privacy policy says form details are not
// sent to Google for advertising, so never add them here.
function trackQuoteSubmitted() {
  const w = window as Window & { dataLayer?: unknown[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event: "quote_submitted" });
}

export function QuoteForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  // Anti-abuse (see lib/turnstile.ts): the Turnstile token is issued by the
  // widget and checked on the server; the honeypot is a field no person sees.
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [turnstileReset, setTurnstileReset] = useState(0);
  const challengeRequired = Boolean(TURNSTILE_SITE_KEY);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setMessage("");
    setFieldErrors({});

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      address: formData.get("address"),
      service_type: formData.get("service_type"),
      property_type: formData.get("property_type"),
      is_insurance_claim: formData.get("is_insurance_claim") === "on",
      message: formData.get("message"),
      sms_consent: formData.get("sms_consent") === "on",
      [HONEYPOT_FIELD]: formData.get(HONEYPOT_FIELD),
      turnstile_token: turnstileToken,
      // Where this visit came from (ad click id, UTM tags); stored on the CRM
      // lead for cost-per-lead reporting. Never sent to Google.
      attribution: readStoredAttribution(),
    };

    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        // 429 from the rate limiter answers with `error`; everything else with `message`.
        setMessage(data?.message ?? data?.error ?? "Something went wrong. Please try again.");
        if (data?.errors) setFieldErrors(data.errors);
        // A token is single-use: whatever went wrong, the next attempt needs
        // a fresh one.
        setTurnstileReset((n) => n + 1);
        return;
      }

      trackQuoteSubmitted();
      setStatus("success");
      setMessage(data?.message ?? "Thanks! We'll be in touch shortly.");
      form.reset();
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again or call us directly.");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-sage/40 bg-surface p-8 text-center shadow-card">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-sage/15 text-evergreen">
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 12.5l5 5 11-11" />
          </svg>
        </div>
        <h3 className="mt-4 font-display text-2xl font-bold text-evergreen">Request received!</h3>
        <p className="mt-2 text-ink-soft">{message}</p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setMessage("");
          }}
          className="btn-secondary mt-6"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="relative rounded-2xl border border-hairline bg-surface p-6 shadow-card sm:p-8"
      noValidate
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClasses}>
            Name <span className="text-gold-dark">*</span>
          </label>
          <input id="name" name="name" type="text" required autoComplete="name" className={inputClasses} placeholder="Jane Doe" />
          {fieldErrors.name && <p className="mt-1 text-sm text-red-600">{fieldErrors.name}</p>}
        </div>

        <div>
          <label htmlFor="email" className={labelClasses}>
            Email <span className="text-gold-dark">*</span>
          </label>
          <input id="email" name="email" type="email" required autoComplete="email" className={inputClasses} placeholder="jane@email.com" />
          {fieldErrors.email && <p className="mt-1 text-sm text-red-600">{fieldErrors.email}</p>}
        </div>

        <div>
          <label htmlFor="phone" className={labelClasses}>
            Phone <span className="text-gold-dark">*</span>
          </label>
          <input id="phone" name="phone" type="tel" required autoComplete="tel" className={inputClasses} placeholder="(816) 555-1234" />
          {fieldErrors.phone && <p className="mt-1 text-sm text-red-600">{fieldErrors.phone}</p>}
        </div>

        <div>
          <label htmlFor="property_type" className={labelClasses}>Property Type</label>
          <select id="property_type" name="property_type" defaultValue="" className={inputClasses}>
            <option value="" disabled>Select property type</option>
            {propertyOptions.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="address" className={labelClasses}>Property Address</label>
          <input id="address" name="address" type="text" autoComplete="street-address" className={inputClasses} placeholder="City, or full street address" />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="service_type" className={labelClasses}>What do you need?</label>
          <select id="service_type" name="service_type" defaultValue="" className={inputClasses}>
            <option value="" disabled>Select a service</option>
            {serviceOptions.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className={labelClasses}>Message</label>
          <textarea id="message" name="message" rows={4} className={inputClasses} placeholder="Tell us about your roof, system, timeline, or claim details..." />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="is_insurance_claim" className="flex items-center gap-3 rounded-xl border border-hairline bg-cream/50 px-4 py-3 text-sm text-ink">
            <input id="is_insurance_claim" name="is_insurance_claim" type="checkbox" className="h-5 w-5 rounded border-muted/50 accent-evergreen focus:ring-evergreen/40" />
            This is related to an insurance claim or roof replacement
          </label>
        </div>

        {/* SMS consent — separate from the insurance-claim checkbox above and
            from form submission itself. Unchecked by default; optional; never
            auto-selected. Do not infer consent from a phone number alone. */}
        <div className="sm:col-span-2">
          <label
            htmlFor="sms_consent"
            className="flex items-start gap-3 rounded-xl border border-hairline bg-cream/50 px-4 py-3 text-sm text-ink-soft"
          >
            <input
              id="sms_consent"
              name="sms_consent"
              type="checkbox"
              className="mt-0.5 h-5 w-5 shrink-0 rounded border-muted/50 accent-evergreen focus:ring-evergreen/40"
            />
            <span>
              I agree to receive conversational and transactional text messages from DC
              Solar KC about my inquiry, appointments, estimates, and project updates.
              Message frequency varies. Message and data rates may apply. Reply STOP to
              opt out or HELP for assistance. Consent is not a condition of purchase.
              View our{" "}
              <a href="/privacy" className="font-medium text-evergreen underline hover:text-gold-dark">
                Privacy Policy
              </a>{" "}
              and{" "}
              <a href="/sms-terms" className="font-medium text-evergreen underline hover:text-gold-dark">
                SMS Terms &amp; Conditions
              </a>
              .
            </span>
          </label>
        </div>
      </div>

      {/* Honeypot. Off-screen, unfocusable, ignored by assistive tech and by
          browser autofill; a person never fills it, a form-filling bot does.
          Not display:none — some bots skip hidden inputs. */}
      <div aria-hidden="true" className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden">
        <label htmlFor={HONEYPOT_FIELD}>Fax number (leave this empty)</label>
        <input
          id={HONEYPOT_FIELD}
          name={HONEYPOT_FIELD}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          defaultValue=""
        />
      </div>

      {challengeRequired && (
        <div className="mt-6">
          <Turnstile onToken={setTurnstileToken} resetSignal={turnstileReset} />
        </div>
      )}

      {status === "error" && message && (
        <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {message}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting" || (challengeRequired && !turnstileToken)}
        className="btn-primary mt-6 w-full text-base disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "submitting"
          ? "Sending..."
          : challengeRequired && !turnstileToken
            ? "Checking you're not a robot…"
            : "Request My Free Quote"}
      </button>
      <p className="mt-3 text-center text-xs text-muted">
        We never sell your information. We share limited details with Google to measure our ads; see
        our{" "}
        <a href="/privacy#cookies" className="font-medium text-evergreen underline hover:text-gold-dark">
          Privacy Policy
        </a>
        . Expect a reply within 1–2 business days.
      </p>
    </form>
  );
}
