import { z } from "zod";

import { ROLE_NAME_MAX } from "@/constants/admin/role-limits";
import type { RolesText } from "@/types/admin/roles";

const name = (t: RolesText["errors"]) =>
  z.string().trim().min(1, t.name).max(ROLE_NAME_MAX, t.name);

export const createRoleNewSchema = (t: RolesText["errors"]) =>
  z.object({ name: name(t), from: z.string().min(1, t.from) });

export const createRoleFormSchema = (t: RolesText["errors"]) =>
  z.object({
    name: name(t),
    permissions: z.array(z.string()).min(1, t.permissions),
  });
