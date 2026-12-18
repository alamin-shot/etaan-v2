import { loadCatalog } from "@/mocks/catalog/load-catalog";
import { childrenOf, toCategorySummary } from "@/mocks/helpers/find-category";
import { ok } from "@/mocks/helpers/respond";
import type { MockHandler } from "@/types/mocks/handler";

// GET /catalog/categories → audience → groups/collections → leaves (D-213), then
// shop-wide collections at the top level (D-221).
export const getCategoryTree: MockHandler = async (_request, { store }) => {
  const { categories } = await loadCatalog(store);
  const summary = (id: string) =>
    childrenOf(categories, id).map((c) => toCategorySummary(c));
  const tree = categories
    .filter((c) => !c.parentId)
    .map((root) => ({
      ...toCategorySummary(root),
      children: childrenOf(categories, root.id).map((child) => ({
        ...toCategorySummary(child),
        children: summary(child.id),
      })),
    }));
  return ok(tree);
};
