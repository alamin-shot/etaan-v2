import { FlashSalesTable } from "./FlashSalesTable";
import { flashSalesHref } from "@/lib/admin/discounts/discounts-href";
import { listTools } from "@/lib/admin/list/list-tools";
import { parseListParams } from "@/lib/admin/list/parse-list-params";
import { pageData } from "@/lib/admin/page-data";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import {
  flashSaleListSchema,
  flashSaleQuerySchema,
} from "@/validations/api/admin/flash-sale-schemas";
import type { DiscountsViewProps } from "@/types/components/pages/admin-discount";

export async function FlashSalesData({ searchParams }: DiscountsViewProps) {
  const params = await searchParams;
  const query = parseListParams(flashSaleQuerySchema, params);
  const tools = await listTools("flash-sales", params);
  const [, admin, t, result] = await Promise.all([
    requirePermission("promotions.view", flashSalesHref(query.page)),
    getDictionary("admin"),
    getDictionary("adminDiscounts"),
    staffData(
      {
        method: "GET",
        path: "/admin/flash-sales",
        query: { ...query, ...tools?.query },
      },
      flashSaleListSchema,
    ),
  ]);
  return (
    <FlashSalesTable
      list={pageData(result, "Flash sales")}
      tools={tools}
      admin={admin}
      t={t}
    />
  );
}
