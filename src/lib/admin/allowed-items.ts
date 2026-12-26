import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import type { AdminSwitch } from "@/types/admin/modules";
import type { PermissionCode } from "@/types/admin/staff";

// Entries this person may use, of parts that are switched on.
export const allowedItems = <
  T extends { permission: PermissionCode; module?: AdminSwitch },
>(
  items: readonly T[],
  permissions: readonly string[],
) =>
  items.filter(
    ({ permission, module }) =>
      permissions.includes(permission) && (!module || isModuleOn(module)),
  );
