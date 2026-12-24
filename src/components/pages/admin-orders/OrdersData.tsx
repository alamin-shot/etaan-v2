import { OrderFilters } from "./filters/OrderFilters";
import { OrdersSummary } from "./summary/OrdersSummary";
import { OrdersTable } from "./table/OrdersTable";
import {
  ListEmpty,
  ListPager,
  ListSummary,
} from "@/components/shared/admin/list";
import { Button } from "@/components/ui/button";
import { parseListParams } from "@/lib/admin/list/parse-list-params";
import { displayOrderRows } from "@/lib/admin/orders/display-order-rows";
import { ordersHref } from "@/lib/admin/orders/orders-href";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import {
  adminOrderListSchema,
  adminOrderQuerySchema,
} from "@/validations/api/admin/order-schemas";
import type { OrdersViewProps } from "@/types/components/pages/admin-orders";

// Counts, filters and rows for the URL, rendered on the server. The permission check and the data
// load side by side (the backend checks the token itself); a refusal wins.
export async function OrdersData({ searchParams }: OrdersViewProps) {
  const query = parseListParams(adminOrderQuerySchema, await searchParams);
  const [, t, list] = await Promise.all([
    requirePermission("orders.view", ordersHref(query, query.page)),
    getDictionary("admin"),
    staffData(
      { method: "GET", path: "/admin/orders", query },
      adminOrderListSchema,
    ),
  ]);
  if (!list.ok) throw new Error(`Orders failed: ${list.error.code}`);
  const { items, page, pageSize, total, counts } = list.data;
  return (
    <>
      <OrdersSummary counts={counts} current={ordersHref(query)} t={t} />
      <OrderFilters t={t} />
      <ListSummary page={page} pageSize={pageSize} total={total} t={t.list} />
      {items.length ? (
        <OrdersTable rows={displayOrderRows(items, t.today)} t={t} />
      ) : (
        <ListEmpty text={t.list.noResults}>
          <Button href={ordersHref({})} variant="outline" size="sm">
            {t.list.clearFilters}
          </Button>
        </ListEmpty>
      )}
      <ListPager
        page={page}
        total={total}
        pageSize={pageSize}
        hrefFor={(n) => ordersHref(query, n)}
        t={t.list}
      />
    </>
  );
}
