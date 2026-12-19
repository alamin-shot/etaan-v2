import { ProductFilters } from "./filters/ProductFilters";
import { ProductsHeader } from "./header/ProductsHeader";
import { ProductsPager } from "./ProductsPager";
import { ProductsTable } from "./table/ProductsTable";
import { ListSummary } from "@/components/shared/admin/list";
import { displayRows } from "@/lib/admin/products/display-rows";
import { parseProductParams } from "@/lib/admin/products/parse-product-params";
import {
  productsHref,
  productsSearch,
} from "@/lib/admin/products/products-href";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { productOptionsSchema } from "@/validations/api/admin/product-bulk-schemas";
import { adminProductListSchema } from "@/validations/api/admin/product-schemas";
import type { ProductsViewProps } from "@/types/components/pages/admin-products";

// The products list (plan 17 §1): filters, sort and page in the URL, rows rendered on the
// server. A failed load throws to the console error page ("Try again").
export async function ProductsView({ searchParams }: ProductsViewProps) {
  const query = parseProductParams(await searchParams);
  const [staff, t] = await Promise.all([
    requirePermission("products.view", productsHref(query, query.page)),
    getDictionary("admin"),
  ]);
  const [list, options] = await Promise.all([
    staffData(
      { method: "GET", path: "/admin/products", query },
      adminProductListSchema,
    ),
    staffData(
      { method: "GET", path: "/admin/products/options" },
      productOptionsSchema,
    ),
  ]);
  if (!list.ok) throw new Error(`Products failed: ${list.error.code}`);
  if (!options.ok) throw new Error(`Options failed: ${options.error.code}`);
  const { items, page, pageSize, total } = list.data;
  return (
    <div className="flex flex-col gap-5">
      <ProductsHeader
        t={t.products}
        exportHref={`/api/admin/products/export${productsSearch(query)}`}
        canExport={staff.permissions.includes("products.export")}
        canCreate={staff.permissions.includes("products.create")}
      />
      <ProductFilters options={options.data} t={t} />
      <ListSummary page={page} pageSize={pageSize} total={total} t={t.list} />
      {items.length ? (
        <ProductsTable
          rows={displayRows(items)}
          categories={options.data.categories}
          t={t}
        />
      ) : (
        <p className="py-12 text-center text-fg-muted">{t.list.noResults}</p>
      )}
      <ProductsPager
        query={query}
        total={total}
        pageSize={pageSize}
        t={t.list}
      />
    </div>
  );
}
