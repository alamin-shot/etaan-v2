import { z } from "zod";

import { STAFF_LIMITS } from "@/constants/admin/staff";
import { isoDateTimeSchema } from "@/validations/api/common-schemas";

// My account (BACKEND-ADMIN §18). PATCH /admin/me → { staff }.
export const accountNameSchema = z.object({
  name: z.string().trim().min(1).max(STAFF_LIMITS.name),
});

// POST /admin/me/password → 204; the other devices are signed out.
export const accountPasswordSchema = z.object({
  current: z.string().min(1).max(STAFF_LIMITS.passwordMax),
  password: z
    .string()
    .min(STAFF_LIMITS.passwordMin)
    .max(STAFF_LIMITS.passwordMax),
});

// GET /admin/me/sessions: this device first, then the last used.
export const staffSessionsSchema = z.object({
  items: z.array(
    z.object({
      id: z.string().min(1).max(120),
      /** "Chrome on Windows". */
      device: z.string(),
      lastSeenAt: isoDateTimeSchema,
      current: z.boolean(),
    }),
  ),
});
