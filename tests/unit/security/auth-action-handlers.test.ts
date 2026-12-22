import { beforeEach, describe, expect, it, vi } from "vitest";

import {
  authRequest,
  authState,
  resetAuthState,
} from "../../helpers/auth-handler-mocks";
import { DEMO_MAILBOX_HEADER } from "@/constants/demo/demo-mailbox";
import { otpSend } from "@/lib/api-handlers/auth/otp-send";

vi.mock(
  "@/config/env-public",
  async () =>
    (await import("../../helpers/auth-handler-mocks")).fakes.publicEnv,
);
vi.mock("@/config/env", () => ({
  env: {
    CUSTOMER_SIGN_IN: "true",
    OTP_DAILY_BUDGET: 500,
    OTP_GLOBAL_PER_HOUR: 60,
    OTP_EMAIL_DAILY_BUDGET: 2000,
    OTP_EMAIL_GLOBAL_PER_HOUR: 300,
  },
}));
vi.mock(
  "@/lib/security/bot-check",
  async () => (await import("../../helpers/auth-handler-mocks")).fakes.botCheck,
);
vi.mock(
  "@/lib/rate-limit/rate-limiter",
  async () =>
    (await import("../../helpers/auth-handler-mocks")).fakes.rateLimiter,
);
vi.mock(
  "@/lib/data-source/call-data-source",
  async () =>
    (await import("../../helpers/auth-handler-mocks")).fakes.callDataSource,
);

const sms = { channel: "sms", phone: "+8801712345678", purpose: "login" };
const email = { channel: "email", email: "a@example.com", purpose: "login" };
const mailbox = "0b6f4a52-3c1e-4b8a-9d2f-7e5c1a0b9d33";
const send = (body: unknown, init: { origin?: string; cookie?: string } = {}) =>
  otpSend(authRequest("otp/send", { body, ...init }));

beforeEach(() => resetAuthState({ ok: true, data: { resendAfter: 60 } }));

describe("POST /auth/otp/send (D-240)", () => {
  it("SMS and email both reach the backend; the demo mailbox id is passed on", async () => {
    const first = await send(sms, { cookie: `demo_mbx=${mailbox}` });
    expect(first.status).toBe(200);
    expect((await send(email)).status).toBe(200);
    expect(authState.calls[0]).toMatchObject({
      path: "/auth/otp/send",
      body: sms,
      headers: { [DEMO_MAILBOX_HEADER]: mailbox },
    });
    expect(authState.calls[1]).toMatchObject({ body: email });
  });

  it("cross-origin → 403, bot → 403, limited → 429 with Retry-After", async () => {
    expect((await send(sms, { origin: "https://evil.test" })).status).toBe(403);
    authState.bot = true;
    expect((await send(email)).status).toBe(403);
    authState.bot = false;
    authState.limited = true;
    const limited = await send(email);
    expect(limited.status).toBe(429);
    expect(limited.headers.get("Retry-After")).toBe("60");
    expect(authState.calls).toHaveLength(0);
  });

  it("a used-up site-wide cap → 503 OTP_UNAVAILABLE, for its own channel only (D-241)", async () => {
    authState.limitedRules = ["otp-sms-day"];
    const capped = await send(sms);
    expect(capped.status).toBe(503);
    expect(await capped.json()).toMatchObject({
      error: { code: "OTP_UNAVAILABLE" },
    });
    expect((await send(email)).status).toBe(200);
    expect(authState.calls).toHaveLength(1);
  });

  it("only BD numbers, valid emails and the login purpose", async () => {
    for (const body of [
      { ...sms, phone: "+14155550100" },
      { ...sms, purpose: "cod" },
      { ...email, email: "not-an-email" },
      { channel: "fax", phone: sms.phone, purpose: "login" },
    ]) {
      expect((await send(body)).status).toBe(422);
    }
    expect(authState.calls).toHaveLength(0);
  });
});
