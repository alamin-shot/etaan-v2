import { OrderPlaced } from "./OrderPlaced";
import { TrackEvent } from "@/components/features/analytics";
import { OrderNotHere } from "@/components/features/orders";
import { orderPurchase } from "@/lib/analytics/order-purchase";
import { getOrder } from "@/services/orders/get-order";
import type { OrderSuccessBodyProps } from "@/types/components/pages/order-success";

// The order from the server, for the device or customer that placed it; anyone else reads nothing.
export async function OrderSuccessBody({ params, t }: OrderSuccessBodyProps) {
  const { orderId } = await params;
  const order = await getOrder(orderId, `/order/${orderId}/success`);
  if (order) {
    return (
      <>
        {order.status.money === "due" ? (
          <TrackEvent
            event={orderPurchase(order)}
            onceKey={`purchase:${order.id}`}
          />
        ) : null}
        <OrderPlaced order={order} t={t} />
      </>
    );
  }
  return (
    <>
      <h1 className="text-2xl font-bold caps">{t.notHereTitle}</h1>
      <OrderNotHere t={t} />
    </>
  );
}
