import { ADMIN_HOME } from "@/constants/admin/routes";
import type { AdminNavItem } from "@/types/admin/nav";

// True on the section's own page and on every page below it (/admin itself only exactly).
export const isCurrentSection = (item: AdminNavItem, pathname: string) =>
  pathname === item.href ||
  (item.href !== ADMIN_HOME && pathname.startsWith(`${item.href}/`));
