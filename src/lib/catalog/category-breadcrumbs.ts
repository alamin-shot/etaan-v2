import type { CategoryPage } from "@/types/api/catalog";

// Home → audience → … → this category (the last one without a link), with language prefixes.
export function categoryBreadcrumbs(category: CategoryPage, homeLabel: string) {
  const trail = category.breadcrumbs;
  return [
    { label: homeLabel, href: "/" as const },
    ...trail.slice(0, -1).map((link) => ({
      label: link.label,
      href: `${link.href}` as const,
    })),
    { label: category.category.name },
  ];
}
