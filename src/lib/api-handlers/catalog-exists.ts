import "server-only";

import { DEFAULT_LOCALE } from "@/constants/locales";
import { categoryPaths } from "@/lib/catalog/category-paths";
import { getCategoryTreeCached } from "@/services/catalog/get-category-tree-cached";
import { getProductIndexCached } from "@/services/catalog/get-product-index-cached";

const answer = (status: 204 | 404 | 503) =>
  new Response(null, { status, headers: { "Cache-Control": "no-store" } });

// Looks the item up in the cached lists (slugs are the same in en and bn, D-208). Guessing random
// slugs only ever reads these two cache entries. If a list cannot load: 503, and the page decides.
export async function catalogExists(kind: string, path: string) {
  if (kind === "c") {
    const tree = await getCategoryTreeCached(DEFAULT_LOCALE);
    if (!tree.ok) return answer(503);
    return answer(categoryPaths(tree.data).includes(path) ? 204 : 404);
  }
  if (kind === "p") {
    const index = await getProductIndexCached();
    if (!index.ok) return answer(503);
    return answer(index.data.some((item) => item.slug === path) ? 204 : 404);
  }
  return answer(404);
}
