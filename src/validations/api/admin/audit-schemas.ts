import { z } from "zod";

import { AUDIT_ACTIONS } from "@/constants/admin/overview";
import { staffSchema } from "@/validations/api/admin/staff-schemas";
import { isoDateTimeSchema } from "@/validations/api/common-schemas";

// One audit entry (D-150, plan 16 §5). Never holds secrets, tokens, passwords or codes.
export const auditEntrySchema = z.object({
  id: z.string().min(1),
  at: isoDateTimeSchema,
  actor: staffSchema.pick({ id: true, name: true, role: true, roleName: true }),
  action: z.enum(AUDIT_ACTIONS),
  entity: z.object({
    type: z.string().min(1).max(40),
    id: z.string().min(1).max(80),
    label: z.string().max(200),
  }),
  changes: z
    .array(
      z.object({
        field: z.string().max(80),
        before: z.string().max(500).nullable(),
        after: z.string().max(500).nullable(),
      }),
    )
    .max(50),
  ip: z.string().max(64).nullable(),
  userAgent: z.string().max(300).nullable(),
});

// GET /admin/audit?page&pageSize&entity&entityId&actor (entityId: one item's history, D-262)
export const auditQuerySchema = z.object({
  page: z.coerce.number().int().min(1).max(10_000).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
  entity: z.string().max(40).optional(),
  entityId: z.string().max(80).optional(),
  actor: z.string().max(80).optional(),
});

// The Activity page's URL (plan 24 C).
export const activityQuerySchema = auditQuerySchema.pick({
  page: true,
  entity: true,
  actor: true,
});

export const auditListSchema = z.object({
  items: z.array(auditEntrySchema),
  page: z.int().positive(),
  pageSize: z.int().positive(),
  total: z.int().nonnegative(),
});
