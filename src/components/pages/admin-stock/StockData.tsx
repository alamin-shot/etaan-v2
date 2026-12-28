import { AdjustStock } from "./adjust";
import { StockTable } from "./StockTable";
import { FilterBar } from "@/components/shared/admin/list";
import { TabLinks } from "@/components/ui/tabs";
import { STOCK_TABS } from "@/constants/admin/products";
import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { uiText } from "@/lib/admin/ui-text";
import { parseListParams } from "@/lib/admin/list/parse-list-params";
import { pageData } from "@/lib/admin/page-data";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { stockHref, stockRequest } from "@/lib/admin/stock/stock-tabs";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { formatNumber } from "@/lib/text/format-number";
import { productOptionsSchema } from "@/validations/api/admin/product-bulk-schemas";
import {
  adminProductListSchema,
  stockQuerySchema,
} from "@/validations/api/admin/product-schemas";
import type { StockViewProps } from "@/types/components/pages/admin-stock";

// Tabs with counts, filters and rows for the URL, from today's product calls (plan 24 C).
export async function StockData({ searchParams }: StockViewProps) {
  const query = parseListParams(stockQuerySchema, await searchParams);
  const [staff, t, tStock, tBuy, list, options] = await Promise.all([
    requirePermission("inventory.view", stockHref(query, query.page)),
    getDictionary("admin"),
    getDictionary("adminStock"),
    getDictionary("adminPurchasing"),
    staffData(
      { method: "GET", path: "/admin/products", query: stockRequest(query) },
      adminProductListSchema,
    ),
    staffData(
      { method: "GET", path: "/admin/products/options" },
      productOptionsSchema,
    ),
  ]);
  const { summary, ...rows } = pageData(list, "Stock");
  const { categories, colours } = pageData(options, "Options");
  const canEdit = staff.permissions.includes("inventory.edit");
  const counts = {
    out: summary.outOfStock,
    low: summary.lowStock,
    all: summary.total,
  };
  return (
    <>
      <TabLinks
        label={tStock.tabs.label}
        value={query.stock}
        items={STOCK_TABS.map((id) => ({
          id,
          label: `${tStock.tabs[id]} (${formatNumber(counts[id])})`,
          href: stockHref({ stock: id }),
        }))}
      />
      <FilterBar
        filters={[
          { kind: "search", name: "q", label: t.products.filters.q },
          {
            kind: "select",
            name: "category",
            label: t.products.filters.category,
            options: categories,
          },
        ]}
        t={t.list}
      />
      {canEdit && isModuleOn("stockTools") ? (
        <AdjustStock
          colours={colours}
          picker={t.picker}
          t={tBuy}
          ui={uiText(t)}
        />
      ) : null}
      <StockTable
        list={rows}
        query={query}
        colours={canEdit ? colours : null}
        t={t}
        tStock={tStock}
      />
    </>
  );
}
