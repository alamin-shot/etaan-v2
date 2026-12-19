import "server-only";

import { categoryPaths } from "@/lib/catalog/category-paths";
import { movedCategory } from "@/lib/catalog/moved-category";
import { getCategoryTreeCached } from "@/services/catalog/get-category-tree-cached";
import { getProductIndexCached } from "@/services/catalog/get-product-index-cached";

const redirect = (to: string) =>
  Response.json(
    { redirectTo: to },
    { headers: { "Cache-Control": "no-store" } },
  );

const answer = (status: 204 | 404 | 503) =>
  new Response(null, { status, headers: { "Cache-Control": "no-store" } });

// Looks the item up in the cached lists. Guessing random
// slugs only ever reads these two cache entries. If a list cannot load: 503, and the page decides.
// A product's former slug or a category's former path: 200 with `{ redirectTo }` (the proxy
// answers 308, D-232, D-262, L3).
export async function catalogExists(kind: string, path: string) {
  if (kind === "c") {
    const tree = await getCategoryTreeCached();
    if (!tree.ok) return answer(503);
    if (categoryPaths(tree.data).includes(path)) return answer(204);
    const moved = movedCategory(tree.data, path);
    return moved ? redirect(`/c/${moved}`) : answer(404);
  }
  if (kind === "p") {
    const index = await getProductIndexCached();
    if (!index.ok) return answer(503);
    if (index.data.some((item) => item.slug === path)) return answer(204);
    const moved = index.data.find((item) => item.formerSlugs?.includes(path));
    return moved ? redirect(`/p/${moved.slug}`) : answer(404);
  }
  return answer(404);
}
