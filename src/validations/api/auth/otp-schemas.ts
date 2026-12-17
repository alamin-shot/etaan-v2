import { z } from "zod";

import {
  bdPhoneSchema,
  emailSchema,
  otpCodeSchema,
} from "@/validations/api/auth/fields";
import { userSchema } from "@/validations/api/auth/user-schema";

// Customers sign in with a one-time code only (D-240): by SMS to a Bangladesh number or by
// email. login = sign in (unknown phone/email = new account); cod and verify arrive with
// checkout (M8) and the account area (M9).
export const otpChannelSchema = z.enum(["sms", "email"]);
export const otpPurposeSchema = z.enum(["login", "cod", "verify"]);

const sms = { channel: z.literal("sms"), phone: bdPhoneSchema };
const email = { channel: z.literal("email"), email: emailSchema };

// Where a code goes: { channel: "sms", phone } or { channel: "email", email }.
export const otpTargetSchema = z.discriminatedUnion("channel", [
  z.object(sms),
  z.object(email),
]);

// POST /auth/otp/send → { resendAfter } (seconds until a new code may be requested).
export const otpSendRequestSchema = z.discriminatedUnion("channel", [
  z.object({ ...sms, purpose: otpPurposeSchema }),
  z.object({ ...email, purpose: otpPurposeSchema }),
]);

// The browser may only ask for sign-in codes.
export const browserOtpSendSchema = z.discriminatedUnion("channel", [
  z.object({ ...sms, purpose: z.literal("login") }),
  z.object({ ...email, purpose: z.literal("login") }),
]);

export const otpSendResponseSchema = z.object({
  resendAfter: z.int().nonnegative(),
});

// POST /auth/otp/verify: wrong 5 times → OTP_INVALIDATED (D-090). Signs in, creating the
// account when the phone/email is new → { user, isNew } + cookies (D-240).
const verifyFields = {
  code: otpCodeSchema,
  remember: z.boolean().default(true),
};

export const otpVerifyRequestSchema = z.discriminatedUnion("channel", [
  z.object({ ...sms, ...verifyFields }),
  z.object({ ...email, ...verifyFields }),
]);

export const otpVerifyResponseSchema = z.object({
  user: userSchema,
  isNew: z.boolean(),
});
