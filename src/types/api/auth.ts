import type { z } from "zod";

import type { logoutRequestSchema } from "@/validations/api/auth/logout-schema";
import type {
  mailboxMessageSchema,
  mailboxMessageTypeSchema,
} from "@/validations/api/auth/mailbox-schemas";
import type {
  otpChannelSchema,
  otpPurposeSchema,
  otpSendRequestSchema,
  otpSendResponseSchema,
  otpTargetSchema,
  otpVerifyRequestSchema,
  otpVerifyResponseSchema,
} from "@/validations/api/auth/otp-schemas";
import type {
  meResponseSchema,
  userSchema,
} from "@/validations/api/auth/user-schema";

// Auth contract types, inferred from the Zod contract schemas (D-214).
export type User = z.infer<typeof userSchema>;
export type MeResponse = z.infer<typeof meResponseSchema>;
export type LogoutRequest = z.infer<typeof logoutRequestSchema>;
export type OtpChannel = z.infer<typeof otpChannelSchema>;
export type OtpPurpose = z.infer<typeof otpPurposeSchema>;
export type OtpTarget = z.infer<typeof otpTargetSchema>;
export type OtpSendRequest = z.infer<typeof otpSendRequestSchema>;
export type OtpSendResponse = z.infer<typeof otpSendResponseSchema>;
export type OtpVerifyRequest = z.input<typeof otpVerifyRequestSchema>;
export type OtpVerifyResponse = z.infer<typeof otpVerifyResponseSchema>;
export type MailboxMessage = z.infer<typeof mailboxMessageSchema>;
export type MailboxMessageType = z.infer<typeof mailboxMessageTypeSchema>;
