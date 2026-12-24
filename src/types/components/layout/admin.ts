import type { ReactNode } from "react";

import type { AdminNavId, AdminNavItem } from "@/types/admin/nav";
import type { Staff } from "@/types/api/admin/auth";
import type { AdminMessages } from "@/types/forms/admin";

export type AdminShellProps = {
  staff: Staff;
  t: AdminMessages;
  closeLabel: string;
  children: ReactNode;
};

export type AdminNavBadges = Partial<Record<AdminNavId, ReactNode>>;

/** The pages this staff member may open (already filtered on the server). */
export type AdminNavProps = {
  t: AdminMessages;
  items: readonly AdminNavItem[];
  /** A count next to a link, e.g. orders to confirm; rendered on the server. */
  badges?: AdminNavBadges;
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

export type AdminTopbarProps = AdminNavProps;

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
