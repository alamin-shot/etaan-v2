import { requireStaffPermission } from "@/mocks/admin/auth/bearer-staff";
import { rowFacts, treeOrder } from "@/mocks/admin/categories/category-info";
import { loadCatalog } from "@/mocks/catalog/load-catalog";
import { MOCK_SIZE_SETS } from "@/mocks/data/catalog/options";
import { findCategory } from "@/mocks/helpers/find-category";
import { ok } from "@/mocks/helpers/respond";
import type { MockHandler } from "@/types/mocks/handler";

// GET /admin/categories (categories.view, L3): the tree as rows, groups to create under, size sets.
export const listAdminCategories: MockHandler = async (request, { store }) => {
  const auth = await requireStaffPermission(store, request, "categories.view");
  if (!auth.ok) return auth.response;
  const { categories, all } = await loadCatalog(store);
  return ok({
    items: treeOrder(categories).map(({ category, depth }) => ({
      ...rowFacts(categories, all, category),
      name: category.name,
      depth,
    })),
    groups: categories
      .filter((c) => c.kind === "group")
      .map((group) => ({
        value: group.id,
        label: `${findCategory(categories, group.parentId ?? "")?.name ?? ""} · ${group.name}`,
      })),
    sizeSets: Object.keys(MOCK_SIZE_SETS),
  });
};
