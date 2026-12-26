import type { NEW_ITEMS } from "@/config/admin/new-items";
import type { ToolsText } from "@/types/admin/items";
import type { AdminNavItem } from "@/types/admin/nav";
import type { AdminSwitch } from "@/types/admin/modules";
import type { PermissionCode } from "@/types/admin/staff";
import type { Workspace } from "@/types/admin/workspace";
import type { AdminUiText } from "@/types/components/shared/admin-editor";

export type NewItemId = keyof ToolsText["create"]["items"];

/** One entry of the "New" button. */
export type NewItem = {
  id: NewItemId;
  href: `/admin/${string}`;
  permission: PermissionCode;
  module?: AdminSwitch;
};

export type NewMenuProps = {
  items: readonly Pick<(typeof NEW_ITEMS)[number], "id" | "href">[];
  t: ToolsText["create"];
};

export type FavouriteButtonProps = {
  favourites: Workspace["favourites"];
  t: ToolsText["favourites"];
  problems: ToolsText["views"];
  ui: AdminUiText;
};

export type FavouriteLinksProps = {
  favourites: Workspace["favourites"];
  collapsed: boolean;
  onNavigate?: () => void;
  t: ToolsText["favourites"];
};

export type ArrangeMenuProps = {
  /** Everything this person may open, with its name. */
  items: readonly { id: AdminNavItem["id"]; label: string }[];
  workspace: Workspace;
  t: ToolsText;
  ui: AdminUiText;
};

export type ShortcutsProps = { t: ToolsText["shortcuts"]; closeLabel: string };
