import type { SmsConsentFields } from "@/types/database";

/**
 * SMS consent evidence for the public quote form (A2P 10DLC compliance).
 * See config/SMS_CONSENT_SETUP.md for the schema this feeds and the scope
 * boundary (this repo captures consent; it does not send SMS).
 *
 * Bump this whenever the disclosure copy in components/QuoteForm.tsx changes
 * materially, so old rows keep an accurate record of what the visitor saw.
 */
export const SMS_CONSENT_VERSION = "dc_solar_sms_quote_v1_2026_08_25";

export const SMS_CONSENT_SOURCE_QUOTE_FORM = "public_quote_form";

/**
 * Builds the full sms_consent_* evidence record from the single client-
 * supplied boolean. Every other field is server-derived — never trust a
 * client-supplied timestamp, source, or version. When `consentGiven` is
 * false, all evidence fields are null: we never fabricate a consent record
 * for a checkbox the visitor left unchecked.
 */
export function buildSmsConsentFields(
  consentGiven: boolean,
  opts: { ip?: string | null; userAgent?: string | null; now?: Date } = {}
): SmsConsentFields {
  if (!consentGiven) {
    return {
      sms_consent: false,
      sms_consent_at: null,
      sms_consent_source: null,
      sms_consent_version: null,
      sms_consent_ip: null,
      sms_consent_user_agent: null,
    };
  }

  const now = opts.now ?? new Date();
  return {
    sms_consent: true,
    sms_consent_at: now.toISOString(),
    sms_consent_source: SMS_CONSENT_SOURCE_QUOTE_FORM,
    sms_consent_version: SMS_CONSENT_VERSION,
    sms_consent_ip: opts.ip || null,
    sms_consent_user_agent: opts.userAgent || null,
  };
}
