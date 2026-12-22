import { updateOrderContact } from "@/mocks/admin/orders/contact";
import { moveOrder } from "@/mocks/admin/orders/move";
import { addOrderNote } from "@/mocks/admin/orders/notes";
import {
  getAdminOrder,
  getOrderCounts,
  listAdminOrders,
} from "@/mocks/admin/orders/reads";
import { settleOrders } from "@/mocks/admin/orders/settle";
import type { MockRoute } from "@/types/mocks/handler";

const ONE = "/admin/orders/:id";

// Staff order routes (L10–L11, plan 22 §4.7–§4.8).
export const ADMIN_ORDER_ROUTES: MockRoute[] = [
  { method: "GET", pattern: "/admin/orders", handler: listAdminOrders },
  { method: "GET", pattern: "/admin/orders/counts", handler: getOrderCounts },
  { method: "POST", pattern: "/admin/orders/settle", handler: settleOrders },
  { method: "GET", pattern: ONE, handler: getAdminOrder },
  { method: "POST", pattern: `${ONE}/status`, handler: moveOrder },
  { method: "PATCH", pattern: `${ONE}/contact`, handler: updateOrderContact },
  { method: "POST", pattern: `${ONE}/notes`, handler: addOrderNote },
];
