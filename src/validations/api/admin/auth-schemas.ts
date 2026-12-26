import { z } from "zod";

import { backendTokensSchema } from "@/validations/api/auth/token-schemas";
import { emailSchema, otpCodeSchema } from "@/validations/api/auth/fields";
import { enrollSchema } from "@/validations/api/admin/enroll-schema";
import { staffSchema } from "@/validations/api/admin/staff-schemas";

// Staff sign-in (plan 16 §3, API-CONTRACTS "Admin → Auth", pending backend agreement).
export const staffLoginRequestSchema = z.object({
  email: emailSchema,
  password: z.string().min(1).max(200),
});

// Backend → BFF: a 2FA challenge. The BFF keeps the id in the httpOnly `adm_2fa` cookie.
export const backendStaffChallengeSchema = z.object({
  challengeId: z.string().min(16).max(128),
  expiresAt: z.number().int().positive(),
  // false: the backend has two-step sign-in off (STAFF_TWO_STEP=false, D-308).
  codeRequired: z.boolean().default(true),
  // Only until this person has set up their authenticator app.
  enroll: enrollSchema.nullish(),
});

// Browser → BFF: only the code; the challenge comes from the cookie.
export const staffVerifyRequestSchema = z.object({ code: otpCodeSchema });

export const backendStaffVerifyRequestSchema = staffVerifyRequestSchema.extend({
  challengeId: backendStaffChallengeSchema.shape.challengeId,
});

export const backendStaffSessionSchema = z.object({
  staff: staffSchema,
  tokens: backendTokensSchema,
});

export const staffLogoutRequestSchema = z.object({
  reason: z.enum(["user", "idle", "expired"]),
});

export const backendStaffLogoutRequestSchema = staffLogoutRequestSchema.extend({
  refreshToken: z.string().min(1).max(2048).optional(),
});

// GET /demo/admin-accounts (mocks only, D-250): the demo panel on /login.
export const demoStaffAccountsSchema = z.object({
  password: z.string().min(1),
  code: z.string().nullable(),
  accounts: z.array(
    z.object({ email: z.email(), role: staffSchema.shape.role }),
  ),
});
