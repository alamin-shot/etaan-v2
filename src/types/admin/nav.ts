import type admin from "@/messages/en/admin.json";
import type { IconName } from "@/types/components/ui/icon";
import type { PermissionCode } from "@/types/admin/staff";

export type AdminNavId = keyof (typeof admin)["nav"];

export type AdminNavItem = {
  id: AdminNavId;
  /** Path on the admin host (proxy.ts adds /admin). */
  href: `/${string}`;
  icon: IconName;
  permission: PermissionCode;
};
