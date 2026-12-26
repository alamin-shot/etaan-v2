import { Suspense } from "react";

import { OrderItems } from "./OrderItems";
import { OrderBilling } from "@/components/pages/admin-order/billing/OrderBilling";
import { OrderCalls } from "@/components/pages/admin-order/calls/OrderCalls";
import { OrderNotes } from "@/components/pages/admin-order/notes/OrderNotes";
import { Panel } from "@/components/shared/admin";
import { ItemHistory } from "@/components/shared/admin/ItemHistory";
import { Skeleton } from "@/components/ui/skeleton";
import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { itemsAreOpen } from "@/lib/orders/order-transitions";
import type { OrderAreaProps } from "@/types/components/pages/admin-order";

// What was bought, the money, calls and notes. History needs audit.view and streams alone.
export function OrderMain({ order, can, t, tOrders }: OrderAreaProps) {
  const desk = isModuleOn("orderDesk");
  const canEdit =
    desk && can("orders.edit") && itemsAreOpen(order.status.delivery);
  return (
    <div className="flex min-w-0 flex-col gap-6 xl:col-span-2">
      <OrderItems order={order} canEdit={canEdit} t={t} tOrders={tOrders} />
      {order.billing && isModuleOn("billing") && can("billing.view") ? (
        <OrderBilling
          order={order}
          billing={order.billing}
          canAdd={can("billing.create")}
          canReverse={can("billing.settle")}
          admin={t}
        />
      ) : null}
      {desk ? (
        <OrderCalls
          order={order}
          canAdd={can("orders.notes")}
          canConfirm={can("orders.approve")}
          admin={t}
        />
      ) : null}
      <OrderNotes order={order} canAdd={can("orders.notes")} t={t.order} />
      {can("audit.view") ? (
        <Panel id="order-history" title={t.order.history}>
          <Suspense fallback={<Skeleton className="m-5 h-24" />}>
            <ItemHistory entityId={order.id} />
          </Suspense>
        </Panel>
      ) : null}
    </div>
  );
}
