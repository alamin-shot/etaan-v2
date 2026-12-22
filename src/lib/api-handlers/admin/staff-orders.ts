import "server-only";

import type { NextRequest } from "next/server";

import { staffOrderWrite } from "@/lib/api-handlers/admin/staff-order-write";
import { jsonErrorOf } from "@/lib/api-proxy/json-response";
import { requestIdOf } from "@/lib/api-proxy/request-id";
import { stockTags } from "@/lib/cache/catalog-tags";
import {
  orderContactSchema,
  orderMoveSchema,
  orderNoteRequestSchema,
  orderSettleResultSchema,
  orderSettleSchema,
} from "@/validations/api/admin/order-change-schemas";
import { adminOrderSchema } from "@/validations/api/admin/order-schemas";
import { orderIdSchema } from "@/validations/api/orders/order-schemas";
import type { AdminOrder } from "@/types/api/admin/orders";

const known = (id: string) => orderIdSchema.safeParse(id).success;
const notFound = (request: NextRequest) =>
  jsonErrorOf(
    404,
    "NOT_FOUND",
    "This order does not exist.",
    requestIdOf(request.headers),
  );

// Cancelled or returned: the pieces are for sale again.
const stockIsBack = ({ status, lines }: AdminOrder) =>
  status.delivery === "cancelled" || status.delivery === "returned"
    ? lines.flatMap((line) => stockTags(line.product.id))
    : [];

// POST /admin/api/orders/{id}/status: orders.edit here; the backend also asks for orders.approve
// (confirm) or orders.cancel (cancel after confirmation), because it knows the current step.
export const staffOrderMove = (request: NextRequest, id: string) =>
  known(id)
    ? staffOrderWrite(request, {
        permission: "orders.edit",
        method: "POST",
        path: `/admin/orders/${id}/status`,
        body: orderMoveSchema,
        result: adminOrderSchema,
        tags: stockIsBack,
      })
    : notFound(request);

// PATCH /admin/api/orders/{id}/contact: orders.edit.
export const staffOrderContact = (request: NextRequest, id: string) =>
  known(id)
    ? staffOrderWrite(request, {
        permission: "orders.edit",
        method: "PATCH",
        path: `/admin/orders/${id}/contact`,
        body: orderContactSchema,
        result: adminOrderSchema,
      })
    : notFound(request);

// POST /admin/api/orders/{id}/notes: orders.notes.
export const staffOrderNote = (request: NextRequest, id: string) =>
  known(id)
    ? staffOrderWrite(request, {
        permission: "orders.notes",
        method: "POST",
        path: `/admin/orders/${id}/notes`,
        body: orderNoteRequestSchema,
        result: adminOrderSchema,
      })
    : notFound(request);

// POST /admin/api/orders/settle: orders.settle.
export const staffOrdersSettle = (request: NextRequest) =>
  staffOrderWrite(request, {
    permission: "orders.settle",
    method: "POST",
    path: "/admin/orders/settle",
    body: orderSettleSchema,
    result: orderSettleResultSchema,
  });
