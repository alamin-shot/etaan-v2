import { lineItem, toTaka } from "@/lib/analytics/to-items";
import type { AnalyticsEvent } from "@/types/analytics/events";
import type { Order } from "@/types/api/orders";

// A placed order. The order number stands for the order; nothing about the customer.
export const orderPurchase = (order: Order): AnalyticsEvent => ({
  name: "purchase",
  params: {
    transaction_id: order.number,
    currency: order.pricing.total.currency,
    value: toTaka(order.pricing.total),
    shipping: toTaka(order.pricing.delivery),
    items: order.lines.map((line) => lineItem(line)),
  },
});
