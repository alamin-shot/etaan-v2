import { requireStaffPermission } from "@/mocks/admin/auth/bearer-staff";
import { writeAudit } from "@/mocks/admin/audit/store";
import { badChoice } from "@/mocks/admin/products/editor-create";
import { productNotFound } from "@/mocks/admin/products/editor-read";
import { loadCatalog } from "@/mocks/catalog/load-catalog";
import { updateStock } from "@/mocks/catalog/save-catalog";
import { fail, ok } from "@/mocks/helpers/respond";
import { skuId, stockKey } from "@/mocks/helpers/sku-id";
import { stockLines, stockQty } from "@/mocks/helpers/stock";
import { validateInput } from "@/mocks/helpers/validate-input";
import { stockUpdateSchema } from "@/validations/api/admin/product-stock-schemas";
import type { MockHandler } from "@/types/mocks/handler";

const changed = () =>
  fail(
    409,
    "STOCK_CHANGED",
    "Stock changed since the editor loaded it. Reload and try again.",
  );

// PATCH /admin/products/{id}/stock (inventory.edit, L2, D-267): a checked set. Every change
// carries the number the editor loaded; if any is no longer true, nothing is saved. Stock does
// not change the product's version, so a product save that follows still works.
export const updateAdminStock: MockHandler = async (
  request,
  { store, params },
) => {
  const auth = await requireStaffPermission(store, request, "inventory.edit");
  if (!auth.ok) return auth.response;
  const input = validateInput(stockUpdateSchema, request.body);
  if (!input.ok) return input.response;
  const product = (await loadCatalog(store)).all.find(
    (p) => p.id === params.id,
  );
  if (!product) return productNotFound();
  const { changes } = input.value;
  const sku = (c: { colour: string; size: string }) =>
    product.colours.includes(c.colour) && product.sizes.includes(c.size);
  if (!changes.every(sku)) return badChoice("changes");
  let stale = false;
  await updateStock(store, (overlay) => {
    const next = { ...overlay };
    for (const change of changes) {
      const id = skuId(product.id, change.colour, change.size);
      const seed = { ...product, stock: undefined };
      const now = overlay[id] ?? stockQty(seed, change.colour, change.size);
      if (now !== change.from) stale = true;
      next[id] = change.to;
    }
    return stale ? overlay : next;
  });
  if (stale) return changed();
  await writeAudit(store, {
    actor: { id: auth.staff.id, name: auth.staff.name, role: auth.staff.role },
    action: "changedStock",
    entity: { type: "product", id: product.id, label: product.name },
    changes: changes.slice(0, 50).map((c) => ({
      field: `stock ${c.colour} / ${c.size}`,
      before: String(c.from),
      after: String(c.to),
    })),
    ip: request.headers?.["x-client-ip"] ?? null,
    userAgent: null,
  });
  const saved = Object.fromEntries(
    changes.map((c) => [stockKey(c.colour, c.size), c.to]),
  );
  return ok({
    stock: stockLines({ ...product, stock: { ...product.stock, ...saved } }),
  });
};
