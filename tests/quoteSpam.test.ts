import assert from "node:assert/strict";
import { test } from "node:test";

import { honeypotTripped, HONEYPOT_FIELD, verifyTurnstile } from "../lib/turnstile";

test("honeypot: empty or absent is a person", () => {
  assert.equal(honeypotTripped({}), false);
  assert.equal(honeypotTripped({ [HONEYPOT_FIELD]: "" }), false);
  assert.equal(honeypotTripped({ [HONEYPOT_FIELD]: "   " }), false);
  assert.equal(honeypotTripped(null), false);
});

test("honeypot: any content trips it", () => {
  assert.equal(honeypotTripped({ [HONEYPOT_FIELD]: "816-555-0000" }), true);
  assert.equal(honeypotTripped({ [HONEYPOT_FIELD]: "x" }), true);
});

test("turnstile: skipped when no secret is configured", async () => {
  const saved = process.env.TURNSTILE_SECRET_KEY;
  delete process.env.TURNSTILE_SECRET_KEY;
  try {
    const result = await verifyTurnstile(undefined, null, async () => {
      throw new Error("must not be called");
    });
    assert.deepEqual(result, { ok: true, skipped: true });
  } finally {
    if (saved) process.env.TURNSTILE_SECRET_KEY = saved;
  }
});

test("turnstile: enforced — missing token fails without a network call", async () => {
  process.env.TURNSTILE_SECRET_KEY = "test-secret";
  try {
    const result = await verifyTurnstile("", "1.2.3.4", async () => {
      throw new Error("must not be called");
    });
    assert.equal(result.ok, false);
  } finally {
    delete process.env.TURNSTILE_SECRET_KEY;
  }
});

test("turnstile: enforced — siteverify success/failure/unreachable", async () => {
  process.env.TURNSTILE_SECRET_KEY = "test-secret";
  try {
    const okFetch: typeof fetch = async (_url, init) => {
      const body = String(init?.body ?? "");
      assert.ok(body.includes("secret=test-secret"), "secret is sent to siteverify");
      assert.ok(body.includes("response=tok"), "token is sent to siteverify");
      assert.ok(body.includes("remoteip=1.2.3.4"), "ip is sent to siteverify");
      return new Response(JSON.stringify({ success: true, hostname: "dcsolarkc.com" }), { status: 200 });
    };
    assert.deepEqual(await verifyTurnstile("tok", "1.2.3.4", okFetch), {
      ok: true,
      skipped: false,
      hostname: "dcsolarkc.com",
    });

    const spentFetch: typeof fetch = async () =>
      new Response(JSON.stringify({ success: false, "error-codes": ["timeout-or-duplicate"] }), { status: 200 });
    const spent = await verifyTurnstile("tok", null, spentFetch);
    assert.equal(spent.ok, false);
    assert.equal(!spent.ok && spent.reason, "timeout-or-duplicate");

    const downFetch: typeof fetch = async () => {
      throw new Error("ECONNRESET");
    };
    const down = await verifyTurnstile("tok", null, downFetch);
    assert.equal(down.ok, false);
    assert.equal(!down.ok && down.reason, "siteverify-unreachable");
  } finally {
    delete process.env.TURNSTILE_SECRET_KEY;
  }
});
