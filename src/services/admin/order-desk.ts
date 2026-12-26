import { adminRequest } from "@/lib/admin/http/admin-request";
import {
  orderBulkResultSchema,
  phoneLookupResultSchema,
} from "@/validations/api/admin/order-bulk-schemas";
import { orderQuoteSchema } from "@/validations/api/admin/order-desk-schemas";
import { adminOrderSchema } from "@/validations/api/admin/order-schemas";
import type {
  OrderBulk,
  OrderCallRequest,
  OrderCreate,
  OrderLabels,
  OrderLinesUpdate,
  OrderQuoteRequest,
} from "@/types/api/admin/order-desk";

// Orders staff write themselves and follow up (BACKEND-ADMIN §13). `key`: against doing it twice.
export const quoteOrder = (data: OrderQuoteRequest) =>
  adminRequest(
    { method: "POST", url: "/orders/quote", data },
    orderQuoteSchema,
  );

export const createOrder = (data: OrderCreate, idempotencyKey: string) =>
  adminRequest(
    { method: "POST", url: "/orders", data, idempotencyKey },
    adminOrderSchema,
  );

export const updateOrderLines = (id: string, data: OrderLinesUpdate) =>
  adminRequest(
    { method: "PUT", url: `/orders/${id}/lines`, data },
    adminOrderSchema,
  );

export const addOrderCall = (id: string, data: OrderCallRequest) =>
  adminRequest(
    { method: "POST", url: `/orders/${id}/calls`, data },
    adminOrderSchema,
  );

export const updateOrderLabels = (id: string, data: OrderLabels) =>
  adminRequest(
    { method: "PATCH", url: `/orders/${id}/labels`, data },
    adminOrderSchema,
  );

export const moveOrders = (data: OrderBulk, idempotencyKey: string) =>
  adminRequest(
    { method: "POST", url: "/orders/bulk", data, idempotencyKey },
    orderBulkResultSchema,
  );

export const findCustomer = (phone: string) =>
  adminRequest(
    { method: "POST", url: "/orders/customer", data: { phone } },
    phoneLookupResultSchema,
  );
