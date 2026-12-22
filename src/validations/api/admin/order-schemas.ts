import { z } from "zod";

import { ORDER_TEXT_LIMITS } from "@/constants/admin/orders";
import {
  DELIVERY_STATUSES,
  MONEY_STATUSES,
} from "@/constants/orders/order-status";
import {
  isoDateTimeSchema,
  moneySchema,
} from "@/validations/api/common-schemas";
import {
  orderIdSchema,
  orderSchema,
  orderStatusSchema,
} from "@/validations/api/orders/order-schemas";

// An empty URL param means "no filter".
const optional = <T extends z.ZodType>(schema: T) =>
  z.preprocess(
    (value) => (value === "" ? undefined : value),
    schema.optional(),
  );

// GET /admin/orders?q&status&payment&from&to&page (plan 22 §4.7): `q` = order number or phone;
// days are Bangladesh days, both included.
export const adminOrderQuerySchema = z.object({
  q: optional(z.string().trim().max(ORDER_TEXT_LIMITS.search)),
  status: optional(z.enum(DELIVERY_STATUSES)),
  payment: optional(z.enum(MONEY_STATUSES)),
  from: optional(z.iso.date()),
  to: optional(z.iso.date()),
  page: optional(z.coerce.number().int().min(1).max(10_000)).default(1),
});

export const adminOrderRowSchema = z.object({
  id: orderIdSchema,
  number: z.string().min(1),
  placedAt: isoDateTimeSchema,
  status: orderStatusSchema,
  customer: z.object({ name: z.string(), phone: z.string() }),
  itemCount: z.int().positive(),
  total: moneySchema,
});

// GET /admin/orders/counts: all orders, whatever the filters. toConfirm shows in the sidebar.
export const orderCountsSchema = z.object({
  toConfirm: z.int().nonnegative(),
  toShip: z.int().nonnegative(),
  onTheWay: z.int().nonnegative(),
  failed: z.int().nonnegative(),
});

export const adminOrderListSchema = z.object({
  items: z.array(adminOrderRowSchema),
  page: z.int().positive(),
  pageSize: z.int().positive(),
  total: z.int().nonnegative(),
  counts: orderCountsSchema,
});

export const orderNoteSchema = z.object({
  id: z.string().min(1),
  at: isoDateTimeSchema,
  author: z.string().min(1),
  text: z.string().min(1).max(ORDER_TEXT_LIMITS.note),
});

// GET /admin/orders/{id}: the customer's order plus what only staff see.
export const adminOrderSchema = orderSchema.extend({
  version: z.int().positive(),
  /** Ordered without an account. */
  guest: z.boolean(),
  cancelReason: z.string().nullable(),
  notes: z.array(orderNoteSchema),
});
