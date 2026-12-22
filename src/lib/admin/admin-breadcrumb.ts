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
  const section = items.find((item) => isCurrentSection(item, pathname));
  if (!section) return [];
  const label = t.nav[section.id];
  if (pathname === section.href) return [{ label }];
  const isNew = pathname === `${section.href}/new`;
  const pages: Partial<Record<AdminNavItem["id"], string>> = {
    products: isNew ? t.productNewTitle : t.productEditTitle,
    categories: isNew ? t.categoryNewTitle : t.categoryEditTitle,
    seo: t.seoPageTitle,
    orders: t.orderTitle,
  };
  return [{ label, href: section.href }, { label: pages[section.id] ?? label }];
}
