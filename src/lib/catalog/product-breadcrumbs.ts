import type { ProductDetail } from "@/types/api/catalog";
import type { Locale } from "@/types/i18n/locale";

// Home → audience → category → this product (the last one without a link).
export function productBreadcrumbs(
  product: ProductDetail,
  locale: Locale,
  homeLabel: string,
) {
  return [
    { label: homeLabel, href: `/${locale}` as const },
    ...product.breadcrumbs.map((link) => ({
      label: link.label,
      href: `/${locale}${link.href}` as const,
    })),
    { label: product.name },
  ];
}
