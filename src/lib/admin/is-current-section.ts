import { ADMIN_HOME } from "@/constants/admin/routes";
import type { AdminNavItem } from "@/types/admin/nav";

const covers = (href: string, pathname: string) =>
  pathname === href || pathname.startsWith(`${href}/`);

// True on the section's own page and on every page below it (/admin itself only exactly), but not on
// pages that have their own entry.
export const isCurrentSection = (item: AdminNavItem, pathname: string) =>
  item.href === ADMIN_HOME
    ? pathname === ADMIN_HOME
    : covers(item.href, pathname) &&
      !(item.except && covers(item.except, pathname));
