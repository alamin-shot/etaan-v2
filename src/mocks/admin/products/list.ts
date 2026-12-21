import { ADMIN_PAGE_SIZE } from "@/constants/admin/list";
import { MAX_EXPORT_ROWS } from "@/constants/admin/products";
import { requireStaffPermission } from "@/mocks/admin/auth/bearer-staff";
import {
  compareProducts,
  matchesQuery,
  toAdminRow,
  updatedAtOf,
} from "@/mocks/admin/products/rows";
import { productsSummary } from "@/mocks/admin/products/summary";
import { loadCatalog } from "@/mocks/catalog/load-catalog";
import { ok } from "@/mocks/helpers/respond";
import { validateInput } from "@/mocks/helpers/validate-input";
import { productExportQuerySchema } from "@/validations/api/admin/product-bulk-schemas";
import { adminProductQuerySchema } from "@/validations/api/admin/product-schemas";
import type { MockHandler } from "@/types/mocks/handler";

const money = (amount: number) => ({ amount, currency: "BDT" as const });

// GET /admin/products (plan 17 §3): every status, filtered, sorted, 50 per page. products.view.
export const listAdminProducts: MockHandler = async (request, { store }) => {
  const auth = await requireStaffPermission(store, request, "products.view");
  if (!auth.ok) return auth.response;
  const input = validateInput(adminProductQuerySchema, request.query);
  if (!input.ok) return input.response;
  const { page, sort, ...filters } = input.value;
  const catalog = await loadCatalog(store);
  const found = catalog.all
    .filter((product) => matchesQuery(product, filters))
    .sort(compareProducts(sort));
  const start = (page - 1) * ADMIN_PAGE_SIZE;
  return ok({
    items: found
      .slice(start, start + ADMIN_PAGE_SIZE)
      .map((product) => toAdminRow(product, catalog)),
    page,
    pageSize: ADMIN_PAGE_SIZE,
    total: found.length,
    summary: productsSummary(catalog.all),
  });
};

// GET /admin/products/export: the filtered list (or ticked ids) as rows. products.export.
export const exportAdminProducts: MockHandler = async (request, { store }) => {
  const auth = await requireStaffPermission(store, request, "products.export");
  if (!auth.ok) return auth.response;
  const input = validateInput(productExportQuerySchema, request.query);
  if (!input.ok) return input.response;
  const { ids, sort, ...filters } = input.value;
  const catalog = await loadCatalog(store);
  const items = catalog.all
    .filter((p) => (ids ? ids.includes(p.id) : matchesQuery(p, filters)))
    .sort(compareProducts(sort))
    .slice(0, MAX_EXPORT_ROWS)
    .map((product) => {
      const row = toAdminRow(product, catalog);
      return {
        id: row.id,
        slug: row.slug,
        name: row.name,
        status: row.status,
        price: row.price,
        category: row.category,
        stock: row.stock,
        type: product.productType,
        fit: product.fit ?? "",
        season: product.season ?? "",
        compareAtPrice: product.compareAtPrice
          ? money(product.compareAtPrice)
          : null,
        colours: [...product.colours],
        sizes: product.sizes,
        updatedAt: updatedAtOf(product),
      };
    });
  return ok({ items });
};
