import { z } from "zod";

import { bdPhoneSchema, otpCodeSchema } from "@/validations/api/auth/fields";

export const otpPurposeSchema = z.enum(["login", "cod", "verify"]);

// POST /auth/otp/send → { resendAfter } (seconds until a new code may be requested).
export const otpSendRequestSchema = z.object({
  phone: bdPhoneSchema,
  purpose: otpPurposeSchema,
});

export const otpSendResponseSchema = z.object({
  resendAfter: z.int().nonnegative(),
});

// POST /auth/otp/verify: wrong 5 times → OTP_INVALIDATED (D-090).
export const otpVerifyRequestSchema = z.object({
  phone: bdPhoneSchema,
  code: otpCodeSchema,
  purpose: otpPurposeSchema,
  remember: z.boolean().default(true),
});
