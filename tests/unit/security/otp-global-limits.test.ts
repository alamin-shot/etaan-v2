import { describe, expect, it, vi } from "vitest";

import { otpGlobalLimits } from "@/lib/api-handlers/auth/otp-global-limits";

vi.mock("@/config/env", () => ({
  env: { OTP_DAILY_BUDGET: 500, OTP_GLOBAL_PER_HOUR: 60 },
}));

// Site-wide SMS caps (D-090, D-237): one shared key across all visitors.
describe("OTP site-wide caps", () => {
  it("adds the hourly and daily caps when configured", async () => {
    const limits = otpGlobalLimits<unknown>();
    expect(limits.map((l) => [l.rule.tokens, l.rule.window])).toEqual([
      [60, "1 h"],
      [500, "1 d"],
    ]);
    for (const limit of limits)
      expect(await limit.key(undefined as never, {})).toBe("all");
  });
});
