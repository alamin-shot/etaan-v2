import { z } from "zod";

// First sign-in: what the authenticator app needs (D-329). A secret: shown once, never stored,
// logged or put in an address.
export const enrollSchema = z.object({
  key: z.string().min(1).max(256),
  uri: z.string().startsWith("otpauth://totp/").max(1024),
});

// Our server → browser, after email and password.
export const staffLoginNextSchema = z.object({
  next: z.literal("2fa"),
  enroll: enrollSchema.optional(),
});
