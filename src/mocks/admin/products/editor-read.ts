import { requireStaffPermission } from "@/mocks/admin/auth/bearer-staff";
import { toAdminDetail } from "@/mocks/admin/products/detail";
import { loadCatalog } from "@/mocks/catalog/load-catalog";
import { fail, ok } from "@/mocks/helpers/respond";
import type { MockHandler } from "@/types/mocks/handler";

export const productNotFound = () =>
  fail(404, "NOT_FOUND", "This product does not exist.");

// GET /admin/products/{id} (products.view): every status, as the editor needs it.
export const getAdminProduct: MockHandler = async (
  request,
  { store, params },
) => {
  const auth = await requireStaffPermission(store, request, "products.view");
  if (!auth.ok) return auth.response;
  const { all } = await loadCatalog(store);
  const product = all.find((item) => item.id === params.id);
  return product ? ok(toAdminDetail(product)) : productNotFound();
};
