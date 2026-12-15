import { MOCK_CATEGORIES } from "@/mocks/data/catalog/categories";
import { childrenOf, toCategorySummary } from "@/mocks/helpers/find-category";
import { ok } from "@/mocks/helpers/respond";
import type { MockHandler } from "@/types/mocks/handler";

// GET /catalog/categories → audience → groups/collections → leaves (D-213), then
// shop-wide collections at the top level (D-221).
export const getCategoryTree: MockHandler = () => {
  const summary = (id: string) =>
    childrenOf(id).map((c) => toCategorySummary(c));
  const tree = MOCK_CATEGORIES.filter((c) => !c.parentId).map((root) => ({
    ...toCategorySummary(root),
    children: childrenOf(root.id).map((child) => ({
      ...toCategorySummary(child),
      children: summary(child.id),
    })),
  }));
  return ok(tree);
};
