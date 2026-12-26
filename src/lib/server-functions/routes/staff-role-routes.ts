import "server-only";

import { moduleWrite } from "@/lib/server-functions/routes/module-write";
import {
  roleCreateSchema,
  roleSchema,
  roleUpdateSchema,
} from "@/validations/api/admin/role-schemas";
import type { ServerRoute } from "@/types/server-functions/server-call";

const role = { module: "roles", result: roleSchema } as const;

// Own roles (BACKEND-ADMIN §30). Only the Owner has the staff area.
export const STAFF_ROLE_ROUTES: readonly ServerRoute[] = [
  moduleWrite({
    ...role,
    method: "POST",
    pattern: "/roles",
    permission: "staff.create",
    body: roleCreateSchema,
    keyed: true,
  }),
  moduleWrite({
    ...role,
    method: "PATCH",
    pattern: "/roles/:id",
    permission: "staff.edit",
    body: roleUpdateSchema,
  }),
];
