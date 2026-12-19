import { requireStaffPermission } from "@/mocks/admin/auth/bearer-staff";
import { auditCategory } from "@/mocks/admin/categories/audit-category";
import { rowFacts } from "@/mocks/admin/categories/category-info";
import { categoryNotFound } from "@/mocks/admin/categories/read";
import { loadCatalog } from "@/mocks/catalog/load-catalog";
import { updateCategories } from "@/mocks/catalog/save-catalog";
import { findCategory } from "@/mocks/helpers/find-category";
import { fail, noContent } from "@/mocks/helpers/respond";
import type { MockHandler } from "@/types/mocks/handler";

// DELETE /admin/categories/{path} (categories.delete, L3, D-268): only an empty shop category
// (no products of any status, no child categories).
export const deleteAdminCategory: MockHandler = async (
  request,
  { store, params },
) => {
  const auth = await requireStaffPermission(
    store,
    request,
    "categories.delete",
  );
  if (!auth.ok) return auth.response;
  const { categories, all } = await loadCatalog(store);
  const category = findCategory(categories, params.path ?? "");
  if (!category) return categoryNotFound();
  if (!rowFacts(categories, all, category).deletable) {
    return fail(
      409,
      "NOT_EMPTY",
      "Only an empty category can be deleted. Move its products first.",
    );
  }
  await updateCategories(store, (list) =>
    list.filter((c) => c.id !== category.id),
  );
  await auditCategory(store, request, auth.staff, "deleted", category);
  return noContent();
};
