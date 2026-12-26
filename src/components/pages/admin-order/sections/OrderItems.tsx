import { Suspense } from "react";

import { OrderLines, OrderTotals } from "@/components/features/orders";
import { OrderEdit } from "@/components/pages/admin-order/edit/OrderEdit";
import { Panel } from "@/components/shared/admin";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { fill } from "@/lib/text/fill";
import type { OrderItemsProps } from "@/types/components/pages/admin-order";

// What was ordered, at the prices the customer agreed to. Items can change until it is packed.
export async function OrderItems({
  order,
  canEdit,
  t,
  tOrders,
}: OrderItemsProps) {
  const { discount } = await getDictionary("adminOrderDesk");
  const reason = order.discountReason;
  return (
    <Panel id="order-items" title={t.order.items} description={t.order.payment}>
      <div className="flex flex-col gap-4 p-5">
        <OrderLines lines={order.lines} t={tOrders} />
        <OrderTotals pricing={order.pricing} t={tOrders} />
        {reason ? (
          <p className="text-sm text-fg-muted">
            {fill(discount.shown, { reason })}
          </p>
        ) : null}
        {canEdit ? (
          <Suspense>
            <OrderEdit order={order} t={t} tOrders={tOrders} />
          </Suspense>
        ) : null}
      </div>
    </Panel>
  );
}
