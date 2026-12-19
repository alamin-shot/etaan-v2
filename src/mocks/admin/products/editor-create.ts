import { randomBytes } from "node:crypto";

import { requireStaffPermission } from "@/mocks/admin/auth/bearer-staff";
import {
  applyEditable,
  invalidField,
  slugTaken,
} from "@/mocks/admin/products/apply-editable";
import { auditProduct } from "@/mocks/admin/products/audit-product";
import { resolvePhotos } from "@/mocks/admin/products/resolve-photos";
import { toAdminDetail } from "@/mocks/admin/products/detail";
import { zeroNewSkus } from "@/mocks/admin/products/new-sku-stock";
import { loadCatalog } from "@/mocks/catalog/load-catalog";
import { updateProducts } from "@/mocks/catalog/save-catalog";
import { fail } from "@/mocks/helpers/respond";
import { validateInput } from "@/mocks/helpers/validate-input";
import { productEditableSchema } from "@/validations/api/admin/product-editor-schemas";
import type { MockProduct } from "@/types/mocks/catalog";
import type { MockHandler } from "@/types/mocks/handler";

export const slugConflict = () =>
  fail(409, "SLUG_TAKEN", "Another product already uses this web address.");

export const badChoice = (field: string) =>
  fail(422, "VALIDATION_FAILED", "Check the highlighted field.", {
    [field]: ["invalid"],
  });

// POST /admin/products (products.create): a new product, never published (D-262).
export const createAdminProduct: MockHandler = async (
  request,
  { store, now },
) => {
  const auth = await requireStaffPermission(store, request, "products.create");
  if (!auth.ok) return auth.response;
  const input = validateInput(productEditableSchema, request.body);
  if (!input.ok) return input.response;
  const { categories } = await loadCatalog(store);
  const field = invalidField(input.value, categories);
  if (field) return badChoice(field);
  const photos = await resolvePhotos(store, input.value.photos);
  if (!photos) return badChoice("photos");
  const at = now.toISOString();
  const result: { created?: MockProduct } = {};
  await updateProducts(store, (all) => {
    if (slugTaken(all, input.value.slug)) return all;
    const blank: MockProduct = {
      id: `prd_${randomBytes(5).toString("hex")}`,
      ...{
        slug: "",
        name: "",
        audience: "men",
        categories: [],
        productType: "",
        sizeSet: "",
      },
      colours: [],
      sizes: [],
      price: 0,
      salesRank: 999,
      version: 1,
      status: "draft",
      publishedAt: at,
      updatedAt: at,
      neverPublished: true,
    };
    const product = applyEditable(blank, input.value, photos, categories);
    result.created =
      input.value.status === "draft"
        ? product
        : { ...product, neverPublished: false };
    return [...all, result.created];
  });
  const { created } = result;
  if (!created) return slugConflict();
  await zeroNewSkus(store, created, null);
  await auditProduct(store, request, auth.staff, "created", created);
  const [saved = created] = (await loadCatalog(store)).all.filter(
    (p) => p.id === created.id,
  );
  return { status: 201, body: { data: toAdminDetail(saved) } };
};
