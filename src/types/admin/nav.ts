import type admin from "@/messages/en/admin.json";
import type { AdminSwitch } from "@/types/admin/modules";
import type { AdminIconName } from "@/types/components/shared/admin-icon";
import type { PermissionCode } from "@/types/admin/staff";

export type AdminNavId = keyof (typeof admin)["nav"];

// "ordersTitle", "stockTitle"…: the browser-tab titles.
export type AdminTitleKey = Extract<keyof typeof admin, `${string}Title`>;

export type AdminNavGroup = keyof (typeof admin)["navGroups"];

export type AdminNavItem = {
  id: AdminNavId;
  /** The heading it stands under; none: above all groups. */
  group?: AdminNavGroup;
  /** The admin page: /admin or /admin/… (D-269). */
  href: "/admin" | `/admin/${string}`;
  /** Pages below this address belong to another entry. */
  except?: `/admin/${string}`;
  icon: AdminIconName;
  permission: PermissionCode;
  /** Shows only while this part is switched on (D-312). */
  module?: AdminSwitch;
};

export type AdminNavSection = {
  group: AdminNavGroup | null;
  items: AdminNavItem[];
};
