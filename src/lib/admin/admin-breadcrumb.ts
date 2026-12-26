import { SUB_PAGES } from "@/config/admin/sub-pages";
import { isCurrentSection } from "@/lib/admin/is-current-section";
import type { AdminNavItem } from "@/types/admin/nav";
import type { AdminMessages } from "@/types/forms/admin";
import type { BreadcrumbEntry } from "@/types/seo/json-ld";

// The section, then "New …" or "Edit …" on its sub-pages. Pages outside the menu (403) have none.
export function adminBreadcrumb(
  pathname: string,
  items: readonly AdminNavItem[],
  t: AdminMessages,
): BreadcrumbEntry<AdminNavItem["href"]>[] {
  // Opened from the account menu, so it is not in the main menu.
  if (pathname === "/admin/account") return [{ label: t.shell.account }];
  const section = items.find((item) => isCurrentSection(item, pathname));
  if (!section) return [];
  const label = t.nav[section.id];
  if (pathname === section.href) return [{ label }];
  const rest = pathname.slice(section.href.length);
  const page = SUB_PAGES[section.id]?.find(([part]) => part.test(rest));
  return [{ label, href: section.href }, { label: page ? t[page[1]] : label }];
}
