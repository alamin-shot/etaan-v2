import { PRODUCTS_PER_SITEMAP, SITEMAP_IDS } from "@/constants/seo/sitemap";

// "pages", "categories", "products-0", "products-1", …
export function sitemapIds(productCount: number): string[] {
  const files = Math.max(1, Math.ceil(productCount / PRODUCTS_PER_SITEMAP));
  return [
    SITEMAP_IDS.pages,
    SITEMAP_IDS.categories,
    ...Array.from({ length: files }, (_, n) => `${SITEMAP_IDS.products}${n}`),
  ];
}
