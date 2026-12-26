import { OrderFilters } from "./filters/OrderFilters";
import { OrderPanel } from "./panel/OrderPanel";
import { OrdersTable } from "./table/OrdersTable";
import { SavedViews } from "./views/SavedViews";
import {
  ListEmpty,
  ListPager,
  ListSummary,
} from "@/components/shared/admin/list";
import { ListViews } from "@/components/shared/admin/list/views/ListViews";
import { PanelFrame } from "@/components/shared/admin/side-panel";
import { Button } from "@/components/ui/button";
import { TabLinks } from "@/components/ui/tabs";
import { panelId } from "@/lib/admin/list/panel-param";
import { displayOrderRows } from "@/lib/admin/orders/display-order-rows";
import { currentOrderTab, orderTabs } from "@/lib/admin/orders/order-tabs";
import { orderPrints } from "@/lib/admin/orders/order-prints";
import { orderDeskChoices } from "@/lib/admin/orders/order-desk-choices";
import { orderQuery } from "@/lib/admin/orders/order-query";
import { ordersHref } from "@/lib/admin/orders/orders-href";
import { pageData } from "@/lib/admin/page-data";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { uiText } from "@/lib/admin/ui-text";
import { readWorkspace } from "@/lib/admin/workspace/read-workspace";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { adminOrderListSchema } from "@/validations/api/admin/order-schemas";
import type { OrdersViewProps } from "@/types/components/pages/admin-orders";

// Tabs, filters and rows for the URL, rendered on the server. The permission check and the data
// load side by side (the backend checks the token itself); a refusal wins.
export async function OrdersData({ searchParams }: OrdersViewProps) {
  const params = await searchParams;
  const query = orderQuery(params);
  const panel = panelId(params);
  const [, t, tDesk, tools, workspace, result] = await Promise.all([
    requirePermission("orders.view", ordersHref(query, query.page)),
    getDictionary("admin"),
    getDictionary("adminOrderDesk"),
    getDictionary("adminTools"),
    readWorkspace(),
    staffData(
      { method: "GET", path: "/admin/orders", query },
      adminOrderListSchema,
    ),
  ]);
  const { items, page, pageSize, total, counts } = pageData(result, "Orders");
  const desk = await orderDeskChoices(t, tDesk);
  const pages = { page, pageSize, total };
  return (
    <>
      <TabLinks
        label={t.orders.tabs.label}
        value={currentOrderTab(query)}
        items={orderTabs(counts, t.orders, desk?.t.toCall)}
      />
      {workspace ? (
        <ListViews
          list="orders"
          views={workspace.views.orders ?? []}
          t={tools.views}
          ui={uiText(t)}
        />
      ) : desk ? (
        <SavedViews t={tDesk.views} errors={tDesk.errors} ui={desk.ui} />
      ) : null}
      <OrderFilters t={t} desk={desk} />
      <ListSummary {...pages} t={t.list} />
      {items.length ? (
        <OrdersTable
          rows={displayOrderRows(items, t.today, desk)}
          desk={desk}
          prints={await orderPrints(t)}
          peek={tools.panel}
          t={t}
        />
      ) : (
        <ListEmpty text={t.list.noResults}>
          <Button href={ordersHref({})} variant="outline" size="sm">
            {t.list.clearFilters}
          </Button>
        </ListEmpty>
      )}
      <PanelFrame
        id={panel}
        title={t.orderTitle}
        ids={items.map(({ id }) => id)}
        t={tools.panel}
      >
        {panel ? <OrderPanel id={panel} admin={t} t={tools.panel} /> : null}
      </PanelFrame>
      <ListPager {...pages} hrefFor={(n) => ordersHref(query, n)} t={t.list} />
    </>
  );
}
