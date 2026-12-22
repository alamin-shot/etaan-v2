import { notFound } from "next/navigation";
import { Suspense } from "react";

import { OrderActions } from "./actions/OrderActions";
import { OrderCustomer } from "./contact/OrderCustomer";
import { OrderNotes } from "./notes/OrderNotes";
import { OrderHeader } from "./sections/OrderHeader";
import { OrderItems } from "./sections/OrderItems";
import { OrderProgress } from "./sections/OrderProgress";
import { Panel } from "@/components/shared/admin";
import { ItemHistory } from "@/components/shared/admin/ItemHistory";
import { Skeleton } from "@/components/ui/skeleton";
import { orderHref } from "@/lib/admin/orders/orders-href";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { contactIsOpen } from "@/lib/orders/order-transitions";
import { adminOrderSchema } from "@/validations/api/admin/order-schemas";
import type { OrderViewProps } from "@/types/components/pages/admin-order";

// /admin/orders/{id} (plan 22 §4.7–§4.8). The permission check and the data load side by side (the
// backend checks the token itself); a refusal wins. History needs audit.view and streams alone.
export async function OrderView({ params }: OrderViewProps) {
  const { id } = await params;
  const [staff, t, tOrders, tCheckout, result] = await Promise.all([
    requirePermission("orders.view", orderHref(id)),
    getDictionary("admin"),
    getDictionary("orders"),
    getDictionary("checkout"),
    staffData({ method: "GET", path: `/admin/orders/${id}` }, adminOrderSchema),
  ]);
  if (!result.ok && result.error.status === 404) notFound();
  if (!result.ok) throw new Error(`Order failed: ${result.error.code}`);
  const order = result.data;
  const can = (code: (typeof staff.permissions)[number]) =>
    staff.permissions.includes(code);
  const canEdit = can("orders.edit") && contactIsOpen(order.status.delivery);
  const { number, version, status } = order;
  return (
    <div className="flex flex-col gap-6">
      <OrderHeader order={order} canPrint={can("orders.edit")} t={t} />
      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-3">
        <div className="flex min-w-0 flex-col gap-6 xl:order-2">
          <Panel id="order-actions" title={t.order.actions.heading}>
            <OrderActions order={{ id, number, version, status }} t={t} />
          </Panel>
          <OrderCustomer
            order={order}
            canEdit={canEdit}
            t={t.order}
            tCheckout={tCheckout}
          />
          <OrderProgress order={order} t={t} tOrders={tOrders} />
        </div>
        <div className="flex min-w-0 flex-col gap-6 xl:col-span-2">
          <OrderItems order={order} t={t} tOrders={tOrders} />
          <OrderNotes order={order} canAdd={can("orders.notes")} t={t.order} />
          {can("audit.view") ? (
            <Panel id="order-history" title={t.order.history}>
              <Suspense fallback={<Skeleton className="m-5 h-24" />}>
                <ItemHistory entityId={id} />
              </Suspense>
            </Panel>
          ) : null}
        </div>
      </div>
    </div>
  );
}
