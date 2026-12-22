import { writeAudit } from "@/mocks/admin/audit/store";
import { requireStaffPermission } from "@/mocks/admin/auth/bearer-staff";
import { bulkChange } from "@/mocks/admin/products/bulk-change";
import { categoryLabel } from "@/mocks/admin/products/rows";
import { sizeSetFor } from "@/mocks/admin/products/size-set";
import { loadCatalog } from "@/mocks/catalog/load-catalog";
import { updateProducts } from "@/mocks/catalog/save-catalog";
import { fail, ok } from "@/mocks/helpers/respond";
import { validateInput } from "@/mocks/helpers/validate-input";
import { productBulkRequestSchema } from "@/validations/api/admin/product-bulk-schemas";
import type { MockProduct } from "@/types/mocks/catalog";
import type { MockHandler } from "@/types/mocks/handler";

// POST /admin/products/bulk (plan 17 §3): publish, archive or move up to 100 products.
// products.edit. Each changed product gets a new version and one audit entry.
export const bulkAdminProducts: MockHandler = async (
  request,
  { store, now },
) => {
  const auth = await requireStaffPermission(store, request, "products.edit");
  if (!auth.ok) return auth.response;
  const input = validateInput(productBulkRequestSchema, request.body);
  if (!input.ok) return input.response;
  const body = input.value;
  const catalog = await loadCatalog(store);
  if (body.action === "setCategory") {
    // Age groups (Boys, Girls, Baby) have no size set: products cannot be filed under them.
    if (!sizeSetFor(catalog.categories, body.categoryId, null)) {
      return fail(422, "VALIDATION_FAILED", "Unknown category.");
    }
  }
  const ids = new Set(body.ids);
  const before = new Map(catalog.all.map((p) => [p.id, p]));
  const changed: MockProduct[] = [];
  await updateProducts(store, (all) =>
    all.map((product) => {
      const next = ids.has(product.id)
        ? bulkChange(product, body, now.toISOString(), catalog.categories)
        : null;
      if (next) changed.push(next);
      return next ?? product;
    }),
  );
  await Promise.all(
    changed.map((product) => {
      const old = before.get(product.id);
      const field = body.action === "setCategory" ? "category" : "status";
      const value = (p?: MockProduct) =>
        field === "status"
          ? (p?.status ?? null)
          : categoryLabel(catalog, p?.categories[0] ?? "");
      return writeAudit(store, {
        actor: {
          id: auth.staff.id,
          name: auth.staff.name,
          role: auth.staff.role,
        },
        action: field === "status" ? "changedStatus" : "updated",
        entity: { type: "product", id: product.id, label: product.name },
        changes: [{ field, before: value(old), after: value(product) }],
        ip: request.headers?.["x-client-ip"] ?? null,
        userAgent: null,
      });
    }),
  );
  return ok({ updated: changed.map(({ id, slug }) => ({ id, slug })) });
};
