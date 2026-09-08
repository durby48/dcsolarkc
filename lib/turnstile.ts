/**
 * Cloudflare Turnstile — server-side verification for the public quote form.
 *
 * The widget on the page only produces a token; nothing about it is trusted
 * until this file has asked Cloudflare's `siteverify` endpoint about it, with
 * the SECRET key that lives only in server env (`TURNSTILE_SECRET_KEY`).
 * Reference: https://developers.cloudflare.com/turnstile/get-started/server-side-validation/
 *
 * STAGED ROLLOUT, ON PURPOSE. Until the secret is set (Devon has to create
 * the widget in the Cloudflare dashboard), `verifyTurnstile` reports
 * `skipped` and the route falls back to honeypot + rate limit, so deploying
 * this code cannot take the form down. Once the secret exists, verification
 * is enforced: no token, a bad token, a spent token, or Cloudflare being
 * unreachable all mean the quote is NOT inserted. Failing closed is the
 * right default for an anti-abuse check — a legitimate visitor sees a
 * "please try again" and the widget re-issues a token.
 *
 * Nothing sensitive is logged: never the secret, never the token.
 */

const SITEVERIFY = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const TIMEOUT_MS = 6000;

export type TurnstileResult =
  | { ok: true; skipped: true }
  | { ok: true; skipped: false; hostname: string | null }
  | { ok: false; reason: string };

type SiteverifyResponse = {
  success?: boolean;
  "error-codes"?: string[];
  hostname?: string;
  challenge_ts?: string;
};

/** True when a secret is configured, i.e. verification will be enforced. */
export function turnstileEnforced(): boolean {
  return Boolean(process.env.TURNSTILE_SECRET_KEY);
}

export async function verifyTurnstile(
  token: unknown,
  remoteIp: string | null,
  fetchImpl: typeof fetch = fetch,
): Promise<TurnstileResult> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return { ok: true, skipped: true };

  if (typeof token !== "string" || token.length === 0 || token.length > 2048) {
    return { ok: false, reason: "missing-input-response" };
  }

  const body = new URLSearchParams({ secret, response: token });
  if (remoteIp) body.set("remoteip", remoteIp);

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetchImpl(SITEVERIFY, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: body.toString(),
      signal: controller.signal,
    });
    if (!res.ok) return { ok: false, reason: `siteverify-http-${res.status}` };
    const data = (await res.json()) as SiteverifyResponse;
    if (data.success === true) {
      return { ok: true, skipped: false, hostname: data.hostname ?? null };
    }
    // e.g. invalid-input-response, timeout-or-duplicate, invalid-input-secret
    return { ok: false, reason: (data["error-codes"] ?? ["unknown"]).join(",") };
  } catch (err) {
    const aborted = (err as { name?: string } | null)?.name === "AbortError";
    return { ok: false, reason: aborted ? "siteverify-timeout" : "siteverify-unreachable" };
  } finally {
    clearTimeout(timer);
  }
}

/**
 * The honeypot: a text field no person can see or tab to. Bots that fill
 * every input fill it. Anything non-empty means "not a person". The field's
 * name is deliberately dull (`fax_number`) so the markup does not advertise
 * what it is.
 */
export const HONEYPOT_FIELD = "fax_number";

export function honeypotTripped(body: unknown): boolean {
  const value = (body as Record<string, unknown> | null)?.[HONEYPOT_FIELD];
  return typeof value === "string" ? value.trim().length > 0 : value != null && value !== false;
}
