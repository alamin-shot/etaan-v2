import { requireStaffPermission } from "@/mocks/admin/auth/bearer-staff";
import { toCategoryDetail } from "@/mocks/admin/categories/detail";
import { loadCatalog } from "@/mocks/catalog/load-catalog";
import { findCategory } from "@/mocks/helpers/find-category";
import { fail, ok } from "@/mocks/helpers/respond";
import type { MockHandler } from "@/types/mocks/handler";

export const categoryNotFound = () =>
  fail(404, "NOT_FOUND", "This category does not exist.");

// GET /admin/categories/{path} (categories.view, L3).
export const getAdminCategory: MockHandler = async (
  request,
  { store, params },
) => {
  const auth = await requireStaffPermission(store, request, "categories.view");
  if (!auth.ok) return auth.response;
  const { categories, all } = await loadCatalog(store);
  const category = findCategory(categories, params.path ?? "");
  return category
    ? ok(toCategoryDetail(categories, all, category))
    : categoryNotFound();
};
