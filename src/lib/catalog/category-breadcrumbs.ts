import type { CategoryPage } from "@/types/api/catalog";
import type { Locale } from "@/types/i18n/locale";

// Home → audience → … → this category (the last one without a link), with language prefixes.
export function categoryBreadcrumbs(
  category: CategoryPage,
  locale: Locale,
  homeLabel: string,
) {
  const trail = category.breadcrumbs;
  return [
    { label: homeLabel, href: `/${locale}` as const },
    ...trail.slice(0, -1).map((link) => ({
      label: link.label,
      href: `/${locale}${link.href}` as const,
    })),
    { label: category.category.name },
  ];
}
