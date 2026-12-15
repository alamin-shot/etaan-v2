import type { ProductDetail } from "@/types/api/catalog";

// Home → audience → category → this product (the last one without a link).
export function productBreadcrumbs(product: ProductDetail, homeLabel: string) {
  return [
    { label: homeLabel, href: "/" as const },
    ...product.breadcrumbs.map((link) => ({
      label: link.label,
      href: `${link.href}` as const,
    })),
    { label: product.name },
  ];
}
