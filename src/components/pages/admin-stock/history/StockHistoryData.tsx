import { StockHistoryTable } from "./StockHistoryTable";
import { FilterBar } from "@/components/shared/admin/list";
import { STOCK_REASONS } from "@/constants/admin/purchasing";
import { dayFilters } from "@/lib/admin/list/day-filters";
import { listTools } from "@/lib/admin/list/list-tools";
import { parseListParams } from "@/lib/admin/list/parse-list-params";
import { pageData } from "@/lib/admin/page-data";
import { stockHistoryHref } from "@/lib/admin/purchasing/purchasing-href";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import {
  stockHistoryQuerySchema,
  stockHistorySchema,
} from "@/validations/api/admin/stock-history-schemas";
import type { SearchViewProps } from "@/types/components/shared/admin-page";

// Filters and rows for the URL.
export async function StockHistoryData({ searchParams }: SearchViewProps) {
  const params = await searchParams;
  const query = parseListParams(stockHistoryQuerySchema, params);
  const tools = await listTools("history", params);
  const [, admin, { history: t }, result] = await Promise.all([
    requirePermission("inventory.view", stockHistoryHref(query, query.page)),
    getDictionary("admin"),
    getDictionary("adminPurchasing"),
    staffData(
      {
        method: "GET",
        path: "/admin/stock/history",
        query: { ...query, ...tools?.query },
      },
      stockHistorySchema,
    ),
  ]);
  return (
    <>
      <FilterBar
        filters={[
          { kind: "search", name: "q", label: t.q },
          {
            kind: "select",
            name: "reason",
            label: t.reason,
            options: STOCK_REASONS.map((value) => ({
              value,
              label: t.reasons[value],
            })),
          },
          ...dayFilters(admin, { from: t.from, to: t.to, date: t.anyDate }),
        ]}
        t={admin.list}
      />
      <StockHistoryTable
        list={pageData(result, "Stock history")}
        query={query}
        tools={tools}
        admin={admin}
        t={t}
      />
    </>
  );
}
