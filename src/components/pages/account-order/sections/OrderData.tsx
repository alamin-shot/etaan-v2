import {
  OrderDetails,
  OrderNotHere,
  PaymentLine,
} from "@/components/features/orders";
import { Button } from "@/components/ui/button";
import { requireUser } from "@/lib/auth/require-user";
import { formatLongDate } from "@/lib/date/format-long-date";
import { fill } from "@/lib/text/fill";
import { getOrder } from "@/services/orders/get-order";
import type { OrderDataProps } from "@/types/components/pages/account-orders";

// The order, after the session check (D-087). Someone else's order reads like an unknown one.
export async function OrderData({ params, t }: OrderDataProps) {
  const { orderId } = await params;
  const page = `/account/orders/${orderId}`;
  const [order] = await Promise.all([
    getOrder(orderId, page),
    requireUser(page),
  ]);
  if (!order) return <OrderNotHere t={t} />;
  return (
    <>
      <div className="flex flex-col gap-1">
        <p>
          {t.orderNumber}: <strong>{order.number}</strong>
        </p>
        <p className="text-fg-muted">
          {fill(t.placedOn, { date: formatLongDate(order.placedAt) })}
        </p>
        <PaymentLine
          money={order.status.money}
          total={order.pricing.total}
          t={t}
        />
      </div>
      <OrderDetails order={order} t={t} />
      <Button
        href="/account/orders"
        prefetch={false}
        variant="outline"
        className="self-start"
      >
        {t.backToOrders}
      </Button>
    </>
  );
}
