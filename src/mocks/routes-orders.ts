import { getOrder } from "@/mocks/handlers/orders/get-order";
import { claimOrders, getMyOrders } from "@/mocks/handlers/orders/my-orders";
import { trackOrder } from "@/mocks/handlers/orders/track-order";
import type { MockRoute } from "@/types/mocks/handler";

// The customer's side of orders (L8–L9).
export const ORDER_ROUTES: MockRoute[] = [
  { method: "POST", pattern: "/orders/track", handler: trackOrder },
  { method: "POST", pattern: "/orders/claim", handler: claimOrders },
  { method: "GET", pattern: "/orders", handler: getMyOrders },
  { method: "GET", pattern: "/orders/:id", handler: getOrder },
];
