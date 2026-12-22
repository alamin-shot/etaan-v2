import { adminRequest } from "@/lib/admin/http/admin-request";
import { orderSettleResultSchema } from "@/validations/api/admin/order-change-schemas";
import { adminOrderSchema } from "@/validations/api/admin/order-schemas";
import type {
  OrderContact,
  OrderMove,
  OrderNoteRequest,
  OrderSettle,
} from "@/types/api/admin/orders";

// Order services for staff (L11): /admin/api/orders/* only.
export const moveOrder = (id: string, data: OrderMove) =>
  adminRequest(
    { method: "POST", url: `/orders/${id}/status`, data },
    adminOrderSchema,
  );

export const updateOrderContact = (id: string, data: OrderContact) =>
  adminRequest(
    { method: "PATCH", url: `/orders/${id}/contact`, data },
    adminOrderSchema,
  );

export const addOrderNote = (id: string, data: OrderNoteRequest) =>
  adminRequest(
    { method: "POST", url: `/orders/${id}/notes`, data },
    adminOrderSchema,
  );

export const settleOrders = (data: OrderSettle) =>
  adminRequest(
    { method: "POST", url: "/orders/settle", data },
    orderSettleResultSchema,
  );
