import { roleName } from "@/lib/admin/roles/role-name";
import type { Role } from "@/types/admin/roles";
import type { AdminMessages } from "@/types/forms/admin";

export const roleOption = (
  { id, name, builtIn }: Role,
  names: AdminMessages["roles"],
) => ({
  value: id,
  label: roleName({ role: id, roleName: builtIn ? undefined : name }, names),
});
