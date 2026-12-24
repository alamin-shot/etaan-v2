import { ProductFilters } from "./filters/ProductFilters";
import { DensityToggle } from "./header/DensityToggle";
import { ProductsSummary } from "./summary/ProductsSummary";
import { ProductsNotice } from "./table/ProductsNotice";
import { ProductsTable } from "./table/ProductsTable";
import {
  ListEmpty,
  ListPager,
  ListSummary,
} from "@/components/shared/admin/list";
import { Button } from "@/components/ui/button";
import { displayRows } from "@/lib/admin/products/display-rows";
import { parseProductParams } from "@/lib/admin/products/parse-product-params";
import { productsHref } from "@/lib/admin/products/products-href";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { productOptionsSchema } from "@/validations/api/admin/product-bulk-schemas";
import { adminProductListSchema } from "@/validations/api/admin/product-schemas";
import type { ProductsViewProps } from "@/types/components/pages/admin-products";

// Counts, filters and rows, rendered on the server for the filters, sort and page in the URL. A
// failed load throws to the console error page ("Try again"). The permission check and the data load
// side by side (the backend checks the token itself); a refusal wins.
export async function ProductsData({ searchParams }: ProductsViewProps) {
  const query = parseProductParams(await searchParams);
  const [, t, list, options] = await Promise.all([
    requirePermission("products.view", productsHref(query, query.page)),
    getDictionary("admin"),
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
  const { items, page, pageSize, total, summary } = list.data;
  return (
    <>
      <ProductsSummary summary={summary} current={productsHref(query)} t={t} />
      <ProductFilters options={options.data} t={t} />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <ListSummary page={page} pageSize={pageSize} total={total} t={t.list} />
        <DensityToggle t={t.products} />
      </div>
      <div className="flex flex-col gap-3">
        <ProductsNotice />
        {items.length ? (
          <ProductsTable
            rows={displayRows(items, t.today)}
            categories={options.data.editorCategories}
            t={t}
          />
        ) : (
          <ListEmpty text={t.list.noResults}>
            <Button href={productsHref({})} variant="outline" size="sm">
              {t.list.clearFilters}
            </Button>
          </ListEmpty>
        )}
      </div>
      <ListPager
        page={query.page}
        hrefFor={(n) => productsHref(query, n)}
        total={total}
        pageSize={pageSize}
        t={t.list}
      />
    </>
  );
}
