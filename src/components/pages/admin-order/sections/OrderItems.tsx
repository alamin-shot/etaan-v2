import { OrderLines, OrderTotals } from "@/components/features/orders";
import { Panel } from "@/components/shared/admin";
import type { OrderSectionProps } from "@/types/components/pages/admin-order";

// What was ordered, at the prices the customer agreed to.
export function OrderItems({ order, t, tOrders }: OrderSectionProps) {
  return (
    <Panel id="order-items" title={t.order.items} description={t.order.payment}>
      <div className="flex flex-col gap-4 p-5">
        <OrderLines lines={order.lines} t={tOrders} />
        <OrderTotals pricing={order.pricing} t={tOrders} />
      </div>
    </Panel>
  );
}
