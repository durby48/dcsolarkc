import { test } from "node:test";
import assert from "node:assert/strict";
import { validateQuoteInput } from "@/lib/validation";
import { buildSmsConsentFields, SMS_CONSENT_VERSION, SMS_CONSENT_SOURCE_QUOTE_FORM } from "@/lib/smsConsent";

const BASE_QUOTE = { name: "Jane Doe", email: "jane@example.com", phone: "8165551234" };

// --- Checkbox default / optionality --------------------------------------

test("sms_consent defaults to false when the field is absent from the payload", () => {
  const result = validateQuoteInput(BASE_QUOTE);
  assert.equal(result.valid, true);
  assert.equal(result.data?.sms_consent, false);
});

test("form submission succeeds without SMS consent (checkbox not required)", () => {
  const result = validateQuoteInput({ ...BASE_QUOTE, sms_consent: false });
  assert.equal(result.valid, true);
  assert.equal(Object.keys(result.errors).length, 0);
});

test("sms_consent only becomes true for an explicit affirmative value", () => {
  for (const truthy of ["on", true, "true", "1"]) {
    assert.equal(validateQuoteInput({ ...BASE_QUOTE, sms_consent: truthy }).data?.sms_consent, true);
  }
  for (const falsy of [false, "false", "", undefined, null, "0", "off"]) {
    assert.equal(validateQuoteInput({ ...BASE_QUOTE, sms_consent: falsy }).data?.sms_consent, false);
  }
});

// --- Server-computed evidence ---------------------------------------------

test("consent evidence is fully populated when the checkbox was checked", () => {
  const now = new Date("2026-08-25T12:00:00.000Z");
  const fields = buildSmsConsentFields(true, { ip: "203.0.113.5", userAgent: "TestAgent/1.0", now });

  assert.equal(fields.sms_consent, true);
  assert.equal(fields.sms_consent_at, now.toISOString());
  assert.equal(fields.sms_consent_source, SMS_CONSENT_SOURCE_QUOTE_FORM);
  assert.equal(fields.sms_consent_version, SMS_CONSENT_VERSION);
  assert.equal(fields.sms_consent_ip, "203.0.113.5");
  assert.equal(fields.sms_consent_user_agent, "TestAgent/1.0");
});

test("no consent evidence is ever fabricated when the checkbox was left unchecked", () => {
  const fields = buildSmsConsentFields(false, { ip: "203.0.113.5", userAgent: "TestAgent/1.0" });

  assert.equal(fields.sms_consent, false);
  assert.equal(fields.sms_consent_at, null);
  assert.equal(fields.sms_consent_source, null);
  assert.equal(fields.sms_consent_version, null);
  // Evidence fields stay null too — nothing to attribute for a no-op.
  assert.equal(fields.sms_consent_ip, null);
  assert.equal(fields.sms_consent_user_agent, null);
});

test("missing IP/user-agent evidence degrades to null rather than throwing", () => {
  const fields = buildSmsConsentFields(true, { now: new Date("2026-08-25T12:00:00.000Z") });
  assert.equal(fields.sms_consent, true);
  assert.equal(fields.sms_consent_ip, null);
  assert.equal(fields.sms_consent_user_agent, null);
});
