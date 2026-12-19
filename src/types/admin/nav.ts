import type admin from "@/messages/en/admin.json";
import type { IconName } from "@/types/components/ui/icon";
import type { PermissionCode } from "@/types/admin/staff";

export type AdminNavId = keyof (typeof admin)["nav"];

export type AdminNavItem = {
  id: AdminNavId;
  /** The admin page: /admin or /admin/… (D-269). */
  href: "/admin" | `/admin/${string}`;
  icon: IconName;
  permission: PermissionCode;
};
