import { z } from "zod";

import {
  emailSchema,
  passwordSchema,
  tokenSchema,
} from "@/validations/api/auth/fields";

// POST /auth/password/forgot: always 204 (no enumeration).
export const forgotPasswordRequestSchema = z.object({ email: emailSchema });

// POST /auth/password/reset: every session of the user is revoked on success.
export const resetPasswordRequestSchema = z.object({
  token: tokenSchema,
  password: passwordSchema,
});

// POST /auth/email/verify.
export const verifyEmailRequestSchema = z.object({ token: tokenSchema });

// POST /auth/email/resend { email }: always 204 (D-237, changed, pending backend agreement).
export const resendVerificationRequestSchema = z.object({ email: emailSchema });
