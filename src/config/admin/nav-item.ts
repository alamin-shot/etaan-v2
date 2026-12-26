import type { AdminNavItem } from "@/types/admin/nav";

// One entry of the admin menu.
export const navItem = (
  group: AdminNavItem["group"],
  id: AdminNavItem["id"],
  href: AdminNavItem["href"],
  icon: AdminNavItem["icon"],
  permission: AdminNavItem["permission"],
  module?: AdminNavItem["module"],
): AdminNavItem => ({ group, id, href, icon, permission, module });
