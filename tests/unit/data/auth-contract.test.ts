import { describe, expect, it } from "vitest";

import { logoutRequestSchema } from "@/validations/api/auth/logout-schema";
import {
  browserOtpSendSchema,
  otpSendRequestSchema,
  otpVerifyRequestSchema,
} from "@/validations/api/auth/otp-schemas";
import { meResponseSchema } from "@/validations/api/auth/user-schema";

const phone = "+8801711000001";

describe("auth contract schemas (D-240)", () => {
  it("accepts Bangladesh mobile numbers only (E.164)", () => {
    const ok = (value: string) =>
      otpSendRequestSchema.safeParse({
        channel: "sms",
        phone: value,
        purpose: "login",
      }).success;
    expect(ok(phone)).toBe(true);
    expect(ok("+8801911000001")).toBe(true);
    expect(ok("01711000001")).toBe(false);
    expect(ok("+8801211000001")).toBe(false);
    expect(ok("+447911123456")).toBe(false);
  });

  it("send: the channel decides the field; the browser may only ask for login", () => {
    const email = { channel: "email", email: "a@example.com" };
    expect(
      browserOtpSendSchema.safeParse({ ...email, purpose: "login" }).success,
    ).toBe(true);
    expect(
      browserOtpSendSchema.safeParse({ ...email, purpose: "cod" }).success,
    ).toBe(false);
    expect(
      otpSendRequestSchema.safeParse({ ...email, purpose: "cod" }).success,
    ).toBe(true);
    expect(
      otpSendRequestSchema.safeParse({
        channel: "email",
        phone,
        purpose: "login",
      }).success,
    ).toBe(false);
  });

  it("verify: 6-digit code; remember defaults on", () => {
    const sms = { channel: "sms", phone };
    expect(otpVerifyRequestSchema.parse({ ...sms, code: "123456" })).toEqual({
      ...sms,
      code: "123456",
      remember: true,
    });
    expect(
      otpVerifyRequestSchema.safeParse({ ...sms, code: "12345" }).success,
    ).toBe(false);
  });

  it("logout reasons and the signed-out me answer", () => {
    expect(logoutRequestSchema.safeParse({ reason: "expired" }).success).toBe(
      true,
    );
    expect(
      meResponseSchema.safeParse({ user: null, session: null }).success,
    ).toBe(true);
  });
});
