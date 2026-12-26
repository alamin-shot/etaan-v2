import { z } from "zod";

import { STAFF_LIMITS, STAFF_STATUSES } from "@/constants/admin/staff";
import {
  roleIdSchema,
  roleOfSchema,
} from "@/validations/api/admin/role-schemas";
import { emailSchema } from "@/validations/api/auth/fields";
import { isoDateTimeSchema } from "@/validations/api/common-schemas";

const name = z.string().trim().min(1).max(STAFF_LIMITS.name);
const role = roleIdSchema;

// One staff account as the owner sees it (BACKEND-ADMIN §4).
export const staffRowSchema = z.object({
  id: z.string().min(1).max(120),
  name,
  email: emailSchema,
  ...roleOfSchema.shape,
  status: z.enum(STAFF_STATUSES),
  twoStep: z.boolean(),
  lastSignInAt: isoDateTimeSchema.nullable(),
  version: z.int().positive(),
});

export const staffListSchema = z.object({ items: z.array(staffRowSchema) });

export const staffInviteSchema = z.object({ name, email: emailSchema, role });

export const staffUpdateSchema = z.object({
  name,
  role,
  active: z.boolean(),
  version: z.int().positive(),
});

// The invited person sets a password (no session): the token comes from the email link.
export const acceptInviteSchema = z.object({
  token: z.string().min(16).max(512),
  password: z
    .string()
    .min(STAFF_LIMITS.passwordMin)
    .max(STAFF_LIMITS.passwordMax),
});
