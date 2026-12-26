import { Suspense } from "react";

import { OrderProgress } from "./OrderProgress";
import { OrderCustomer } from "@/components/pages/admin-order/contact/OrderCustomer";
import { OrderLabels } from "@/components/pages/admin-order/labels/OrderLabels";
import { OrderReturnsPanel } from "@/components/pages/admin-order/returns/OrderReturnsPanel";
import { Panel } from "@/components/shared/admin";
import { OrderActions } from "@/components/shared/admin/orders/actions/OrderActions";
import { TaskPanel } from "@/components/shared/admin/tasks";
import { Skeleton } from "@/components/ui/skeleton";
import { courierOptions } from "@/lib/admin/orders/courier-options";
import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { quickAdd } from "@/lib/admin/quick-add/quick-add-setup";
import { contactIsOpen } from "@/lib/orders/order-transitions";
import type { OrderAreaProps } from "@/types/components/pages/admin-order";

// What to do next, who gets it, where the parcel is. First on a phone.
export async function OrderSide(props: OrderAreaProps) {
  const { order, can, t, tOrders, tCheckout } = props;
  const { id, number, version, status } = order;
  const canEdit = can("orders.edit");
  const [couriers, addCourier] = canEdit
    ? await Promise.all([courierOptions(t), quickAdd("courier")])
    : [[], null];
  return (
    <div className="flex min-w-0 flex-col gap-6 xl:order-2">
      <Panel id="order-actions" title={t.order.actions.heading}>
        <OrderActions
          order={{ id, number, version, status }}
          couriers={couriers}
          addCourier={addCourier}
          t={t}
        />
      </Panel>
      {isModuleOn("orderDesk") ? (
        <Suspense fallback={<Skeleton className="h-48 rounded-card" />}>
          <OrderLabels order={order} canEdit={canEdit} admin={t} />
        </Suspense>
      ) : null}
      <OrderCustomer
        order={order}
        canEdit={canEdit && contactIsOpen(status.delivery)}
        t={t}
        tCheckout={tCheckout}
      />
      <Suspense>
        <TaskPanel about={{ kind: "orders", id }} admin={t} />
      </Suspense>
      <OrderProgress order={order} t={t} tOrders={tOrders} />
      {status.delivery === "delivered" &&
      isModuleOn("returns") &&
      can("returns.view") ? (
        <OrderReturnsPanel order={order} canEdit={can("returns.edit")} />
      ) : null}
    </div>
  );
}
