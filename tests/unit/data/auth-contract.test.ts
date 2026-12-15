import { describe, expect, it } from "vitest";

import {
  loginRequestSchema,
  registerRequestSchema,
} from "@/validations/api/auth/login-schemas";
import {
  otpSendRequestSchema,
  otpVerifyRequestSchema,
} from "@/validations/api/auth/otp-schemas";
import { resetPasswordRequestSchema } from "@/validations/api/auth/password-schemas";
import { meResponseSchema } from "@/validations/api/auth/user-schema";

describe("auth contract schemas", () => {
  it("login takes email or phone (not both, not neither); remember defaults on", () => {
    const byEmail = loginRequestSchema.parse({
      email: "a@example.com",
      password: "x",
    });
    expect(byEmail.remember).toBe(true);
    expect(
      loginRequestSchema.safeParse({ phone: "+8801711000001", password: "x" })
        .success,
    ).toBe(true);
    expect(loginRequestSchema.safeParse({ password: "x" }).success).toBe(false);
    expect(
      loginRequestSchema.safeParse({
        email: "a@example.com",
        phone: "+8801711000001",
        password: "x",
      }).success,
    ).toBe(false);
  });

  it("accepts Bangladesh mobile numbers only (E.164)", () => {
    const ok = (phone: string) =>
      otpSendRequestSchema.safeParse({ phone, purpose: "login" }).success;
    expect(ok("+8801711000001")).toBe(true);
    expect(ok("+8801911000001")).toBe(true);
    expect(ok("01711000001")).toBe(false);
    expect(ok("+8801211000001")).toBe(false);
    expect(ok("+447911123456")).toBe(false);
  });

  it("register: names, email or phone, password 8–128 (D-092, D-141)", () => {
    const base = {
      firstName: "A",
      lastName: "B",
      password: "longenough",
      acceptTerms: true,
    };
    expect(
      registerRequestSchema.safeParse({ ...base, email: "a@example.com" })
        .success,
    ).toBe(true);
    expect(registerRequestSchema.safeParse(base).success).toBe(false);
    expect(
      registerRequestSchema.safeParse({
        ...base,
        email: "a@example.com",
        password: "short",
      }).success,
    ).toBe(false);
    expect(
      registerRequestSchema.safeParse({
        ...base,
        email: "a@example.com",
        password: "x".repeat(129),
      }).success,
    ).toBe(false);
  });

  it("OTP codes are 6 digits; reset tokens are long", () => {
    expect(
      otpVerifyRequestSchema.safeParse({
        phone: "+8801711000001",
        code: "12345",
        purpose: "login",
      }).success,
    ).toBe(false);
    expect(
      resetPasswordRequestSchema.safeParse({
        token: "short",
        password: "longenough",
      }).success,
    ).toBe(false);
  });

  it("me: a user with its session, or nulls when signed out", () => {
    expect(
      meResponseSchema.safeParse({ user: null, session: null }).success,
    ).toBe(true);
  });
});
