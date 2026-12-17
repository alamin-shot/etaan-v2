import { z } from "zod";

import { userSchema } from "@/validations/api/auth/user-schema";

// Backend ↔ BFF only (API-CONTRACTS "Backend ↔ BFF auth", M5 batch 2). These bodies never reach the browser: the BFF turns tokens into
// httpOnly cookies (§11.9). Times are epoch milliseconds.
const tokenStringSchema = z.string().min(1).max(2048);

export const backendTokensSchema = z.object({
  accessToken: tokenStringSchema,
  refreshToken: tokenStringSchema,
  accessExpiresAt: z.number().int().positive(),
  refreshExpiresAt: z.number().int().positive(),
  remember: z.boolean(),
});

// POST /auth/otp/verify (backend) → user + tokens; isNew = the account was created now (D-240).
export const backendLoginResponseSchema = z.object({
  user: userSchema,
  isNew: z.boolean(),
  tokens: backendTokensSchema,
});

// POST /auth/refresh (backend): the refresh token in the body → new tokens (rotation).
export const backendRefreshRequestSchema = z.object({
  refreshToken: tokenStringSchema,
});

export const backendRefreshResponseSchema = z.object({
  tokens: backendTokensSchema,
});

// POST /auth/logout (backend): ends the sign-in the refresh token belongs to, if any.
export const backendLogoutRequestSchema = z.object({
  refreshToken: tokenStringSchema.optional(),
  reason: z.enum(["user", "expired"]),
});
