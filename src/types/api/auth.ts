import type { z } from "zod";

import type {
  loginRequestSchema,
  logoutRequestSchema,
  registerRequestSchema,
} from "@/validations/api/auth/login-schemas";
import type {
  browserOtpPurposeSchema,
  otpPurposeSchema,
  otpSendRequestSchema,
  otpSendResponseSchema,
  otpVerifyRequestSchema,
} from "@/validations/api/auth/otp-schemas";
import type {
  forgotPasswordRequestSchema,
  resendVerificationRequestSchema,
  resetPasswordRequestSchema,
  verifyEmailRequestSchema,
} from "@/validations/api/auth/password-schemas";
import type {
  mailboxMessageSchema,
  mailboxMessageTypeSchema,
} from "@/validations/api/auth/mailbox-schemas";
import type {
  meResponseSchema,
  userSchema,
} from "@/validations/api/auth/user-schema";

// Auth contract types, inferred from the Zod contract schemas (D-214).
export type User = z.infer<typeof userSchema>;
export type MeResponse = z.infer<typeof meResponseSchema>;
export type LoginRequest = z.input<typeof loginRequestSchema>;
export type RegisterRequest = z.infer<typeof registerRequestSchema>;
export type LogoutRequest = z.infer<typeof logoutRequestSchema>;
export type OtpPurpose = z.infer<typeof otpPurposeSchema>;
export type OtpSendRequest = z.infer<typeof otpSendRequestSchema>;
export type OtpSendResponse = z.infer<typeof otpSendResponseSchema>;
export type OtpVerifyRequest = z.input<typeof otpVerifyRequestSchema>;
export type ForgotPasswordRequest = z.infer<typeof forgotPasswordRequestSchema>;
export type ResetPasswordRequest = z.infer<typeof resetPasswordRequestSchema>;
export type VerifyEmailRequest = z.infer<typeof verifyEmailRequestSchema>;
export type ResendVerificationRequest = z.infer<
  typeof resendVerificationRequestSchema
>;
export type BrowserOtpPurpose = z.infer<typeof browserOtpPurposeSchema>;
export type MailboxMessage = z.infer<typeof mailboxMessageSchema>;
export type MailboxMessageType = z.infer<typeof mailboxMessageTypeSchema>;
