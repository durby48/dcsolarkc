// Lead attribution: where a quote request came from (ad click ids, UTM tags,
// landing page, referrer). Shared by the browser capture (components/
// AttributionCapture.tsx), the quote form and the /api/quote route, and stored
// on public.leads.attribution so the app's marketing dashboard can work out
// cost per lead by ad platform.
//
// First party only: one cookie on our own domain, nothing sent to a third
// party. First touch wins, except a new Google or Meta ad click (gclid /
// fbclid) replaces what was stored, because that click is the paid touch.

export const ATTRIBUTION_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "gclid",
  "fbclid",
  "landing_page",
  "referrer",
] as const;

export type AttributionKey = (typeof ATTRIBUTION_KEYS)[number];
export type LeadAttribution = Partial<Record<AttributionKey, string>>;

export const ATTRIBUTION_MAX_LEN = 300;
export const ATTRIBUTION_COOKIE = "dcs_attr";
export const ATTRIBUTION_MAX_AGE_SEC = 90 * 24 * 60 * 60;

/**
 * Keeps only the listed keys with non-empty string values, each cut to 300
 * characters. Anything else (numbers, objects, unknown keys) is dropped.
 * Returns null when nothing is left.
 */
export function sanitizeAttribution(raw: unknown): LeadAttribution | null {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const src = raw as Record<string, unknown>;
  const out: LeadAttribution = {};
  for (const key of ATTRIBUTION_KEYS) {
    const v = src[key];
    if (typeof v !== "string") continue;
    const trimmed = v.trim().slice(0, ATTRIBUTION_MAX_LEN);
    if (trimmed) out[key] = trimmed;
  }
  return Object.keys(out).length ? out : null;
}

// ---- browser side ---------------------------------------------------------

/** Reads the stored attribution cookie (browser only). */
export function readStoredAttribution(): LeadAttribution | null {
  if (typeof document === "undefined") return null;
  const hit = document.cookie
    .split("; ")
    .find((c) => c.startsWith(`${ATTRIBUTION_COOKIE}=`));
  if (!hit) return null;
  try {
    return sanitizeAttribution(
      JSON.parse(decodeURIComponent(hit.slice(ATTRIBUTION_COOKIE.length + 1))),
    );
  } catch {
    return null;
  }
}

function writeStoredAttribution(a: LeadAttribution) {
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie =
    `${ATTRIBUTION_COOKIE}=${encodeURIComponent(JSON.stringify(a))}` +
    `; Max-Age=${ATTRIBUTION_MAX_AGE_SEC}; Path=/; SameSite=Lax${secure}`;
}

/**
 * Runs once per full page load. Stores this visit's source unless an earlier
 * one is already stored; a fresh gclid/fbclid always replaces it.
 */
export function captureAttribution() {
  if (typeof window === "undefined") return;
  if (/^\/(login|operations)(\/|$)/.test(window.location.pathname)) return;

  const params = new URLSearchParams(window.location.search);
  const fromUrl: Record<string, string> = {};
  for (const key of ATTRIBUTION_KEYS) {
    if (key === "landing_page" || key === "referrer") continue;
    const v = params.get(key);
    if (v) fromUrl[key] = v;
  }

  const existing = readStoredAttribution();
  const newClick = Boolean(fromUrl.gclid || fromUrl.fbclid);
  if (existing && !newClick) return;

  // Our own pages are not a referrer worth keeping.
  let referrer = document.referrer;
  try {
    if (referrer && new URL(referrer).origin === window.location.origin) referrer = "";
  } catch {
    referrer = "";
  }

  const next = sanitizeAttribution({
    ...fromUrl,
    landing_page: window.location.pathname,
    referrer,
  });
  if (next) writeStoredAttribution(next);
}
