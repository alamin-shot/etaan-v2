import { adminRequest } from "@/lib/admin/http/admin-request";
import { roleSchema } from "@/validations/api/admin/role-schemas";
import type { RoleCreate, RoleUpdate } from "@/types/admin/roles";

// Own roles (BACKEND-ADMIN §30); they go into the bin like everything else.
export const createRole = (data: RoleCreate, idempotencyKey: string) =>
  adminRequest(
    { method: "POST", url: "/roles", data, idempotencyKey },
    roleSchema,
  );

export const updateRole = (id: string, data: RoleUpdate) =>
  adminRequest({ method: "PATCH", url: `/roles/${id}`, data }, roleSchema);
