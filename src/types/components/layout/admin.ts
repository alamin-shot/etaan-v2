import type { ReactNode } from "react";

import type { AdminNavId, AdminNavItem } from "@/types/admin/nav";
import type { ToolsText } from "@/types/admin/items";
import type { Workspace } from "@/types/admin/workspace";
import type { FavouriteLinksProps } from "@/types/components/layout/admin-workspace";
import type { Staff } from "@/types/api/admin/auth";
import type { AdminMessages } from "@/types/forms/admin";

export type AdminShellProps = {
  staff: Staff;
  t: AdminMessages;
  tools: ToolsText;
  /** Favourites and menu of the account; null while that part is off. */
  workspace: Workspace | null;
  closeLabel: string;
  /** The notifications bell, when that part is on. */
  bell?: ReactNode;
  children: ReactNode;
};

export type AdminNavBadges = Partial<Record<AdminNavId, ReactNode>>;

/** The pages this staff member may open (already filtered on the server). */
export type AdminNavProps = {
  t: AdminMessages;
  items: readonly AdminNavItem[];
  /** A count next to a link, e.g. orders to confirm; rendered on the server. */
  badges?: AdminNavBadges;
  /** The account's own links, above the menu. */
  favourites?: Omit<FavouriteLinksProps, "collapsed" | "onNavigate">;
  /** Under the menu: "Arrange menu". */
  foot?: ReactNode;
};

export type AdminNavListProps = AdminNavProps & {
  pathname: string;
  collapsed: boolean;
  onNavigate?: () => void;
};

export type AdminNavLinkProps = Pick<
  AdminNavListProps,
  "pathname" | "collapsed" | "onNavigate"
> & { item: AdminNavItem; label: string; badge?: ReactNode };

export type AdminTopbarProps = AdminNavProps &
  Pick<AdminShellProps, "bell"> &
  AdminUserMenuProps & {
    /** What the menu shows; `items` names the pages in the breadcrumb. */
    menu: AdminNavProps["items"];
    /** The star and "New". */
    tools?: ReactNode;
  };

export type AdminUserMenuProps = AdminTextProps & {
  /** "Keyboard shortcuts". */
  shortcutsLabel: string;
  /** Link to "My account". */
  account: boolean;
};

export type AdminTextProps = { t: AdminMessages };

export type AdminBrandProps = AdminTextProps & {
  /** Sign-in card: tile above the name, centred. */
  centered?: boolean;
};

export type AdminThemeSwitchProps = AdminTextProps & {
  iconsOnly?: boolean;
  className?: string;
};

export type AdminSidebarUserProps = AdminTextProps & { collapsed: boolean };

export type StaffConsoleProps = { children: ReactNode };
