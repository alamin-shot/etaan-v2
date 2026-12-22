import { randomBytes } from "node:crypto";

import { requireStaffPermission } from "@/mocks/admin/auth/bearer-staff";
import { auditProduct } from "@/mocks/admin/products/audit-product";
import { isDeletable } from "@/mocks/admin/products/facts";
import { zeroNewSkus, zeroStock } from "@/mocks/admin/products/new-sku-stock";
import { toAdminDetail } from "@/mocks/admin/products/detail";
import { productNotFound } from "@/mocks/admin/products/editor-read";
import { updateProducts } from "@/mocks/catalog/save-catalog";
import { fail, noContent } from "@/mocks/helpers/respond";
import type { MockProduct } from "@/types/mocks/catalog";
import type { MockHandler } from "@/types/mocks/handler";

// DELETE /admin/products/{id} (products.delete): only a draft that was never published
// (D-257 Q4); anything else is archived instead.
export const deleteAdminProduct: MockHandler = async (
  request,
  { store, params },
) => {
  const auth = await requireStaffPermission(store, request, "products.delete");
  if (!auth.ok) return auth.response;
  const result: { gone?: MockProduct; refused?: boolean } = {};
  await updateProducts(store, (all) =>
    all.filter((product) => {
      if (product.id !== params.id) return true;
      if (isDeletable(product)) {
        result.gone = product;
        return false;
      }
      result.refused = true;
      return true;
    }),
  );
  if (result.refused) {
    return fail(
      409,
      "NOT_DELETABLE",
      "Only drafts that were never published can be deleted.",
    );
  }
  if (!result.gone) return productNotFound();
  await auditProduct(store, request, auth.staff, "deleted", result.gone);
  return noContent();
};

// "<slug>-copy", then "-copy-2", "-copy-3"… the first free one (slugs stay ≤ 120 characters).
function copySlug(all: MockProduct[], slug: string) {
  const used = new Set(all.flatMap((p) => [p.slug, ...(p.formerSlugs ?? [])]));
  for (let n = 1; ; n += 1) {
    const suffix = n === 1 ? "-copy" : `-copy-${n}`;
    const candidate = `${slug.slice(0, 120 - suffix.length)}${suffix}`;
    if (!used.has(candidate)) return candidate;
  }
}

// POST /admin/products/{id}/duplicate (products.create) → a new draft "<name> (copy)" (D-262).
export const duplicateAdminProduct: MockHandler = async (
  request,
  { store, now, params },
) => {
  const auth = await requireStaffPermission(store, request, "products.create");
  if (!auth.ok) return auth.response;
  const at = now.toISOString();
  const result: { copy?: MockProduct } = {};
  await updateProducts(store, (all) => {
    const source = all.find((product) => product.id === params.id);
    if (!source) return all;
    result.copy = {
      ...source,
      id: `prd_${randomBytes(5).toString("hex")}`,
      name: `${source.name.slice(0, 113)} (copy)`,
      slug: copySlug(all, source.slug),
      status: "draft",
      version: 1,
      publishedAt: at,
      updatedAt: at,
      neverPublished: true,
      formerSlugs: undefined,
      stock: undefined,
    };
    return [...all, result.copy];
  });
  if (!result.copy) return productNotFound();
  await zeroNewSkus(store, result.copy, null);
  await auditProduct(store, request, auth.staff, "created", result.copy);
  const copy = result.copy;
  return {
    status: 201,
    body: { data: toAdminDetail({ ...copy, stock: zeroStock(copy) }) },
  };
};
