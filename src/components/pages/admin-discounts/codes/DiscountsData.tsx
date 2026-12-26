import { DiscountsTable } from "./DiscountsTable";
import { FilterBar } from "@/components/shared/admin/list";
import { DISCOUNT_STATUSES } from "@/constants/admin/discounts";
import { discountsHref } from "@/lib/admin/discounts/discounts-href";
import { listTools } from "@/lib/admin/list/list-tools";
import { parseListParams } from "@/lib/admin/list/parse-list-params";
import { pageData } from "@/lib/admin/page-data";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import {
  discountListSchema,
  discountQuerySchema,
} from "@/validations/api/admin/discount-schemas";
import type { DiscountsViewProps } from "@/types/components/pages/admin-discount";

// Filters and rows for the URL.
export async function DiscountsData({ searchParams }: DiscountsViewProps) {
  const params = await searchParams;
  const query = parseListParams(discountQuerySchema, params);
  const tools = await listTools("discounts", params);
  const [, admin, t, result] = await Promise.all([
    requirePermission("promotions.view", discountsHref(query, query.page)),
    getDictionary("admin"),
    getDictionary("adminDiscounts"),
    staffData(
      {
        method: "GET",
        path: "/admin/discounts",
        query: { ...query, ...tools?.query },
      },
      discountListSchema,
    ),
  ]);
  const list = pageData(result, "Discounts");
  return (
    <>
      <FilterBar
        filters={[
          { kind: "search", name: "q", label: t.filters.q },
          {
            kind: "select",
            name: "status",
            label: t.filters.status,
            options: DISCOUNT_STATUSES.map((value) => ({
              value,
              label: t.status[value],
            })),
          },
        ]}
        t={admin.list}
      />
      <DiscountsTable
        list={list}
        query={query}
        tools={tools}
        admin={admin}
        t={t}
      />
    </>
  );
}
