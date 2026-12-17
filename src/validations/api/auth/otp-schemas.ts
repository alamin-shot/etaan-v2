import { z } from "zod";

import { bdPhoneSchema, otpCodeSchema } from "@/validations/api/auth/fields";

// login = phone sign-in (unknown phone = new account, D-091); register = finish a phone sign-up
// (D-237); cod and verify arrive with checkout (M8) and the account area (M9).
export const otpPurposeSchema = z.enum(["login", "register", "cod", "verify"]);

// The purposes the browser may use in M5.
export const browserOtpPurposeSchema = z.enum(["login", "register"]);

// POST /auth/otp/send → { resendAfter } (seconds until a new code may be requested).
export const otpSendRequestSchema = z.object({
  phone: bdPhoneSchema,
  purpose: otpPurposeSchema,
});

export const otpSendResponseSchema = z.object({
  resendAfter: z.int().nonnegative(),
});

// POST /auth/otp/verify: wrong 5 times → OTP_INVALIDATED (D-090). login → { user } + cookies;
// register → 204, no sign-in (D-237).
export const otpVerifyRequestSchema = z.object({
  phone: bdPhoneSchema,
  code: otpCodeSchema,
  purpose: otpPurposeSchema,
  remember: z.boolean().default(true),
});

export const browserOtpSendSchema = otpSendRequestSchema.extend({
  purpose: browserOtpPurposeSchema,
});

export const browserOtpVerifySchema = otpVerifyRequestSchema.extend({
  purpose: browserOtpPurposeSchema,
});
