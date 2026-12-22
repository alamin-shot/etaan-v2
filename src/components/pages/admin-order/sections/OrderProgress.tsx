import { CourierInfo, OrderTimeline } from "@/components/features/orders";
import { Panel } from "@/components/shared/admin";
import { fill } from "@/lib/text/fill";
import type { OrderSectionProps } from "@/types/components/pages/admin-order";

// Every step with its time, who carries the parcel, and why the order was cancelled.
export function OrderProgress({ order, t, tOrders }: OrderSectionProps) {
  return (
    <Panel id="order-progress" title={t.order.progress}>
      <div className="flex flex-col gap-4 p-5">
        <OrderTimeline timeline={order.timeline} t={tOrders} />
        {order.courier ? (
          <CourierInfo courier={order.courier} t={tOrders} />
        ) : null}
        {order.cancelReason ? (
          <p className="text-sm">
            {fill(t.order.cancelReason, { reason: order.cancelReason })}
          </p>
        ) : null}
      </div>
    </Panel>
  );
}
