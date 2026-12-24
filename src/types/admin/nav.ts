import type admin from "@/messages/en/admin.json";
import type { AdminIconName } from "@/types/components/shared/admin-icon";
import type { PermissionCode } from "@/types/admin/staff";

export type AdminNavId = keyof (typeof admin)["nav"];

export type AdminNavGroup = keyof (typeof admin)["navGroups"];

export type AdminNavItem = {
  id: AdminNavId;
  /** The heading it stands under; none: above all groups. */
  group?: AdminNavGroup;
  /** The admin page: /admin or /admin/… (D-269). */
  href: "/admin" | `/admin/${string}`;
  icon: AdminIconName;
  permission: PermissionCode;
};

export type AdminNavSection = {
  group: AdminNavGroup | null;
  items: AdminNavItem[];
};
