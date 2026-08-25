# SMS Consent Evidence — setup (A2P 10DLC compliance)

Adds SMS-consent evidence to the public quote form so the opt-in flow is
verifiable for A2P 10DLC campaign review. A phone number alone is **never**
treated as consent — the visitor must affirmatively check a separate, optional,
unchecked-by-default checkbox on the quote form.

This only touches `public.quote_requests` (the website's lead-capture table).
It does not touch `public.customers`, `public.messages`, or any table the
operations / mobile app writes to — those already carry their own
`sms_opt_out_at` / `sms_opt_in_source` state and are out of scope here.

---

## 1. Run the SQL (Supabase → SQL Editor)

```sql
-- Additive only — safe to run against the live table, no backfill, no
-- existing row is touched (every new column defaults to "no consent").
alter table public.quote_requests
  add column if not exists sms_consent boolean not null default false,
  add column if not exists sms_consent_at timestamptz,
  add column if not exists sms_consent_source text,
  add column if not exists sms_consent_version text,
  add column if not exists sms_consent_ip text,
  add column if not exists sms_consent_user_agent text;

comment on column public.quote_requests.sms_consent is
  'Affirmative SMS opt-in from the public quote form checkbox. Never inferred from a phone number.';
comment on column public.quote_requests.sms_consent_at is
  'UTC timestamp the checkbox was affirmatively checked at submission time. Null when sms_consent is false.';
comment on column public.quote_requests.sms_consent_source is
  'Where consent was captured, e.g. public_quote_form.';
comment on column public.quote_requests.sms_consent_version is
  'Disclosure copy version shown at the time of consent, e.g. dc_solar_sms_quote_v1_2026_08_25.';
```

Applied 2026-08-25 to project `kjamxfezsathrsbztiln` via the Supabase
Management API (same access this repo's README already documents for running
setup SQL) — not a manual dashboard-only edit.

## 2. Behavior

- The checkbox defaults to **unchecked**; the form submits fine either way.
- `sms_consent_at` / `_source` / `_version` are only ever set by the server,
  and only when `sms_consent` is `true` — never from a client-supplied value.
- Re-submitting the quote form always records a fresh, independent consent
  decision for that submission; it never mutates an earlier row.
- `sms_consent_ip` / `sms_consent_user_agent` are best-effort evidence (same
  IP header the rate limiter already reads); absent when not available.

## 3. Scope note — SMS *sending*

This repo (the marketing site) has no SMS-sending code path today — no Twilio
SDK, no `TWILIO_*` env vars, nothing that calls out to send a text. The
`messages` / `comms_settings` tables and the actual Twilio-backed send/receive
logic live in the DC Solar operations / mobile app, which reads consent state
from `public.customers.sms_opt_in_source` / `sms_opt_out_at` — a separate table
this migration does not touch.

So: enforcing "no automated SMS without consent" at the point a message is
actually sent has to happen in that app's codebase, not here. This repo only
guarantees the evidence exists at the point of capture. See the handback for
the full explanation of that boundary.
