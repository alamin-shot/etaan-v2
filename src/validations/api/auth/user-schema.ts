import { z } from "zod";

import { isoDateTimeSchema } from "@/validations/api/common-schemas";

// The signed-in customer as the browser may see it (no tokens, no hashes). `name` is derived from
// first + last name (D-141); OTP-created accounts start without a name (D-091).
export const userSchema = z.object({
  id: z.string().min(1),
  firstName: z.string().max(80),
  lastName: z.string().max(80),
  name: z.string().max(161),
  email: z.email().nullable(),
  phone: z.string().nullable(),
  emailVerified: z.boolean(),
  phoneVerified: z.boolean(),
  profileComplete: z.boolean(),
  roles: z.array(z.literal("customer")).min(1),
});

// GET /auth/me: user and session expiry, or nulls when signed out.
export const meResponseSchema = z.object({
  user: userSchema.nullable(),
  session: z.object({ expiresAt: isoDateTimeSchema }).nullable(),
});

export const userResponseSchema = z.object({ user: userSchema });
