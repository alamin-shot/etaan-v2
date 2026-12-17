import type {
  ADMIN_ACTIONS,
  ADMIN_MODULES,
  EXTRA_PERMISSIONS,
} from "@/constants/admin/permissions";
import type { STAFF_ROLES } from "@/constants/admin/roles";

export type StaffRole = (typeof STAFF_ROLES)[number];
export type AdminModule = (typeof ADMIN_MODULES)[number];
export type AdminAction = (typeof ADMIN_ACTIONS)[keyof typeof ADMIN_ACTIONS];

// `module.action`, e.g. "orders.edit", plus the extra single codes.
export type PermissionCode =
  `${AdminModule}.${AdminAction}` | (typeof EXTRA_PERMISSIONS)[number];

export type RoleMatrix = Record<
  StaffRole,
  "all" | Partial<Record<AdminModule, string>>
>;

export type RoleExtras = Partial<Record<StaffRole, readonly PermissionCode[]>>;
