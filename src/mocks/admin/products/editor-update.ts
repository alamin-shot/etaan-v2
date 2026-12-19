import { requireStaffPermission } from "@/mocks/admin/auth/bearer-staff";
import {
  applyEditable,
  invalidField,
  slugTaken,
} from "@/mocks/admin/products/apply-editable";
import { auditProduct } from "@/mocks/admin/products/audit-product";
import { resolvePhotos } from "@/mocks/admin/products/resolve-photos";
import { loadCatalog } from "@/mocks/catalog/load-catalog";
import { toAdminDetail } from "@/mocks/admin/products/detail";
import { badChoice, slugConflict } from "@/mocks/admin/products/editor-create";
import { productNotFound } from "@/mocks/admin/products/editor-read";
import { nextVersion } from "@/mocks/admin/products/next-version";
import { zeroNewSkus } from "@/mocks/admin/products/new-sku-stock";
import { updateProducts } from "@/mocks/catalog/save-catalog";
import { fail, ok } from "@/mocks/helpers/respond";
import { validateInput } from "@/mocks/helpers/validate-input";
import { productUpdateSchema } from "@/validations/api/admin/product-editor-schemas";
import type { RawResponse } from "@/types/data-source/request";
import type { MockProduct } from "@/types/mocks/catalog";
import type { MockHandler } from "@/types/mocks/handler";

const stale = () =>
  fail(409, "VERSION_CONFLICT", "This product was changed by someone else.");

// PATCH /admin/products/{id} (products.edit) with the version the editor loaded (D-257 Q7):
// an older version is refused, never merged.
export const updateAdminProduct: MockHandler = async (
  request,
  { store, now, params },
) => {
  const auth = await requireStaffPermission(store, request, "products.edit");
  if (!auth.ok) return auth.response;
  const input = validateInput(productUpdateSchema, request.body);
  if (!input.ok) return input.response;
  const catalog = await loadCatalog(store);
  const field = invalidField(input.value, catalog.categories);
  if (field) return badChoice(field);
  const current = catalog.all.find((p) => p.id === params.id);
  if (!current) return productNotFound();
  const photos = await resolvePhotos(store, input.value.photos, current);
  if (!photos) return badChoice("photos");
  const result: {
    error?: RawResponse;
    before?: MockProduct;
    after?: MockProduct;
  } = {};
  await updateProducts(store, (all) =>
    all.map((product) => {
      if (product.id !== params.id) return product;
      if (product.version !== input.value.version) result.error = stale();
      else if (slugTaken(all, input.value.slug, product.id))
        result.error = slugConflict();
      if (result.error) return product;
      result.before = product;
      result.after = nextVersion(
        product,
        applyEditable(product, input.value, photos, catalog.categories),
        now.toISOString(),
      );
      return result.after;
    }),
  );
  const { error, before, after } = result;
  if (error) return error;
  if (!before || !after) return productNotFound();
  await zeroNewSkus(store, after, before);
  const action = before.status === after.status ? "updated" : "changedStatus";
  await auditProduct(store, request, auth.staff, action, after, before);
  const fresh = (await loadCatalog(store)).all.find((p) => p.id === after.id);
  return ok(toAdminDetail(fresh ?? after));
};
