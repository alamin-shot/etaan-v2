import { z } from "zod";

import { ROLE_NAME_MAX } from "@/constants/admin/role-limits";

/** One of the seven built-in roles, or the id of an own one (plan 26 E). */
export const roleIdSchema = z.string().regex(/^[a-zA-Z0-9_-]{1,60}$/);
/** A person's role; the name comes with own roles only. */
export const roleOfSchema = z.object({
  role: roleIdSchema,
  roleName: z.string().max(ROLE_NAME_MAX).optional(),
});
export const permissionsSchema = z
  .array(z.string().regex(/^[a-z]+\.[a-z]+$/))
  .max(200);

const name = z.string().trim().min(1).max(ROLE_NAME_MAX);

// GET /admin/roles and /admin/roles/{id} (BACKEND-ADMIN §30).
export const roleSchema = z.object({
  id: roleIdSchema,
  name,
  builtIn: z.boolean(),
  permissions: permissionsSchema,
  /** How many people have it. */
  staff: z.int().nonnegative(),
  version: z.int().positive(),
});
export const roleListSchema = z.object({ items: z.array(roleSchema) });

export const roleCreateSchema = z.object({ name, from: roleIdSchema });
export const roleUpdateSchema = z.object({
  name,
  permissions: permissionsSchema.min(1),
  version: z.int().positive(),
});
