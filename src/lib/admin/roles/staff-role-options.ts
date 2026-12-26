import "server-only";

import { STAFF_ROLES } from "@/constants/admin/roles";
import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { roleOption } from "@/lib/admin/roles/role-option";
import { staffData } from "@/lib/admin/staff-data";
import { roleListSchema } from "@/validations/api/admin/role-schemas";
import type { FilterOption } from "@/types/components/shared/admin-filters";
import type { AdminMessages } from "@/types/forms/admin";

// The roles a colleague can get: also the own ones, once they are on.
export async function staffRoleOptions(
  names: AdminMessages["roles"],
): Promise<FilterOption[]> {
  if (isModuleOn("roles")) {
    const result = await staffData(
      { method: "GET", path: "/admin/roles" },
      roleListSchema,
    );
    if (result.ok)
      return result.data.items.map((one) => roleOption(one, names));
  }
  return STAFF_ROLES.map((value) => ({ value, label: names[value] }));
}
