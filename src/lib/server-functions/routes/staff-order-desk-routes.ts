import "server-only";

import { RATE_LIMITS } from "@/constants/security/rate-limits";
import { stockTags } from "@/lib/cache/catalog-tags";
import { moduleWrite } from "@/lib/server-functions/routes/module-write";
import {
  orderBulkResultSchema,
  orderBulkSchema,
  phoneLookupResultSchema,
} from "@/validations/api/admin/order-bulk-schemas";
import {
  orderCreateSchema,
  orderLinesUpdateSchema,
  orderQuoteRequestSchema,
  orderQuoteSchema,
} from "@/validations/api/admin/order-desk-schemas";
import {
  orderCallRequestSchema,
  orderLabelsSchema,
  phoneLookupSchema,
} from "@/validations/api/admin/order-follow-schemas";
import { adminOrderSchema } from "@/validations/api/admin/order-schemas";
import type { AdminOrder } from "@/types/api/admin/orders";
import type { ServerRoute } from "@/types/server-functions/server-call";

const common = {
  module: "orderDesk",
  method: "POST",
  permission: "orders.edit",
  rule: RATE_LIMITS.adminOrderWrite,
  result: adminOrderSchema,
} as const;

// Pieces are taken or given back: the shop's stock is old now.
const tags = ({ lines }: AdminOrder) =>
  lines.flatMap((line) => stockTags(line.product.id));

// The order desk (BACKEND-ADMIN §13). The backend also asks for orders.approve where an order gets
// confirmed, and knows how much discount the role may give.
export const STAFF_ORDER_DESK_ROUTES: readonly ServerRoute[] = [
  moduleWrite({
    ...common,
    pattern: "/orders/quote",
    permission: "orders.view",
    rule: RATE_LIMITS.adminOrderQuote,
    body: orderQuoteRequestSchema,
    result: orderQuoteSchema,
  }),
  moduleWrite({
    ...common,
    pattern: "/orders/customer",
    permission: "orders.create",
    body: phoneLookupSchema,
    result: phoneLookupResultSchema,
  }),
  moduleWrite({
    ...common,
    pattern: "/orders/bulk",
    body: orderBulkSchema,
    result: orderBulkResultSchema,
    keyed: true,
  }),
  moduleWrite({
    ...common,
    pattern: "/orders",
    permission: "orders.create",
    body: orderCreateSchema,
    keyed: true,
    tags,
  }),
  moduleWrite({
    ...common,
    method: "PUT",
    pattern: "/orders/:id/lines",
    body: orderLinesUpdateSchema,
    tags,
  }),
  moduleWrite({
    ...common,
    pattern: "/orders/:id/calls",
    permission: "orders.notes",
    body: orderCallRequestSchema,
  }),
  moduleWrite({
    ...common,
    method: "PATCH",
    pattern: "/orders/:id/labels",
    body: orderLabelsSchema,
  }),
];
