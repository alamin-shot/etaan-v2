import { requireStaffPermission } from "@/mocks/admin/auth/bearer-staff";
import { auditCategory } from "@/mocks/admin/categories/audit-category";
import { scopeOf } from "@/mocks/admin/categories/category-info";
import { categoryNotFound } from "@/mocks/admin/categories/read";
import { badChoice } from "@/mocks/admin/products/editor-create";
import { loadCatalog } from "@/mocks/catalog/load-catalog";
import { updateCategories } from "@/mocks/catalog/save-catalog";
import { findCategory } from "@/mocks/helpers/find-category";
import { noContent } from "@/mocks/helpers/respond";
import { validateInput } from "@/mocks/helpers/validate-input";
import { categoryMoveSchema } from "@/validations/api/admin/category-schemas";
import type { MockHandler } from "@/types/mocks/handler";

// POST /admin/categories/move { id, direction } (categories.edit, L3): swaps a shop category with
// its neighbour in the same group. At the edge nothing changes.
export const moveAdminCategory: MockHandler = async (request, { store }) => {
  const auth = await requireStaffPermission(store, request, "categories.edit");
  if (!auth.ok) return auth.response;
  const input = validateInput(categoryMoveSchema, request.body);
  if (!input.ok) return input.response;
  const { id, direction } = input.value;
  const { categories } = await loadCatalog(store);
  const category = findCategory(categories, id);
  if (!category) return categoryNotFound();
  if (scopeOf(categories, category) !== "full") return badChoice("id");
  let moved = false;
  await updateCategories(store, (all) => {
    const siblings = all
      .map((c, index) => ({ c, index }))
      .filter(({ c }) => c.parentId === category.parentId);
    const at = siblings.findIndex(({ c }) => c.id === id);
    const other = siblings[direction === "up" ? at - 1 : at + 1];
    const self = siblings[at];
    if (!other || !self) return all;
    moved = true;
    const next = [...all];
    next[self.index] = other.c;
    next[other.index] = self.c;
    return next;
  });
  if (moved) {
    await auditCategory(
      store,
      request,
      auth.staff,
      "updated",
      category,
      undefined,
      [{ field: "order", before: null, after: direction }],
    );
  }
  return noContent();
};
