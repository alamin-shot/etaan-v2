import { describe, expect, it, vi } from "vitest";

import { otpGlobalLimits } from "@/lib/api-handlers/auth/otp-global-limits";

vi.mock("@/config/env", () => ({
  env: {
    OTP_DAILY_BUDGET: 500,
    OTP_GLOBAL_PER_HOUR: 60,
    OTP_EMAIL_DAILY_BUDGET: 2000,
    OTP_EMAIL_GLOBAL_PER_HOUR: 300,
  },
}));

// Site-wide caps, SMS and email apart (D-090, D-237, D-241): one shared key across all visitors.
describe("OTP site-wide caps", () => {
  it("SMS uses the SMS budget, email the email budget", async () => {
    const rows = (channel: "sms" | "email") =>
      otpGlobalLimits<unknown>(channel).map((l) => [
        l.rule.name,
        l.rule.tokens,
        l.rule.window,
      ]);
    expect(rows("sms")).toEqual([
      ["otp-sms-hour", 60, "1 h"],
      ["otp-sms-day", 500, "1 d"],
    ]);
    expect(rows("email")).toEqual([
      ["otp-email-hour", 300, "1 h"],
      ["otp-email-day", 2000, "1 d"],
    ]);
    for (const limit of otpGlobalLimits<unknown>("email"))
      expect(await limit.key(undefined as never, {})).toBe("all");
  });
});
