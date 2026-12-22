import "server-only";

import { sitemapIds } from "@/lib/seo/sitemap/sitemap-ids";
import { getProductIndexCached } from "@/services/catalog/get-product-index-cached";

// The ids of all sitemap files, from the cached product list.
export async function listSitemapIds() {
  const index = await getProductIndexCached();
  return sitemapIds(index.ok ? index.data.length : 0);
}
