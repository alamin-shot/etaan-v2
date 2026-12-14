import "server-only";

import { PRODUCTS_PER_SITEMAP, SITEMAP_IDS } from "@/constants/seo/sitemap";
import { getProductIndexCached } from "@/services/catalog/get-product-index-cached";

// "pages", "categories", "products-0", "products-1", …
export async function listSitemapIds(): Promise<string[]> {
  const index = await getProductIndexCached();
  const total = index.ok ? index.data.length : 0;
  const files = Math.max(1, Math.ceil(total / PRODUCTS_PER_SITEMAP));
  return [
    SITEMAP_IDS.pages,
    SITEMAP_IDS.categories,
    ...Array.from({ length: files }, (_, n) => `${SITEMAP_IDS.products}${n}`),
  ];
}
