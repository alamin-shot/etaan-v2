import "server-only";

import { categoryPaths } from "@/lib/catalog/category-paths";
import { getCategoryTreeCached } from "@/services/catalog/get-category-tree-cached";
import { getProductIndexCached } from "@/services/catalog/get-product-index-cached";

const answer = (status: 204 | 404 | 503) =>
  new Response(null, { status, headers: { "Cache-Control": "no-store" } });

// Looks the item up in the cached lists. Guessing random
// slugs only ever reads these two cache entries. If a list cannot load: 503, and the page decides.
// A product's former slug: 200 with `{ redirectTo }` (the proxy answers 308, D-232, D-262).
export async function catalogExists(kind: string, path: string) {
  if (kind === "c") {
    const tree = await getCategoryTreeCached();
    if (!tree.ok) return answer(503);
    return answer(categoryPaths(tree.data).includes(path) ? 204 : 404);
  }
  if (kind === "p") {
    const index = await getProductIndexCached();
    if (!index.ok) return answer(503);
    if (index.data.some((item) => item.slug === path)) return answer(204);
    const moved = index.data.find((item) => item.formerSlugs?.includes(path));
    if (!moved) return answer(404);
    return Response.json(
      { redirectTo: `/p/${moved.slug}` },
      { headers: { "Cache-Control": "no-store" } },
    );
  }
  return answer(404);
}
