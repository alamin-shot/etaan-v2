import { z } from "zod";
import { ORDER_TEXT_LIMITS } from "@/constants/admin/orders";
import { orderBillingSchema } from "@/validations/api/admin/billing-schemas";

import {
  orderCallSchema,
  orderRowExtras,
} from "@/validations/api/admin/order-extra-schemas";
import { storedAddressSchema } from "@/validations/api/checkout/address-schema";
import {
  isoDateTimeSchema,
  moneySchema,
} from "@/validations/api/common-schemas";
import {
  orderIdSchema,
  orderLineSchema,
  orderSchema,
  orderStatusSchema,
} from "@/validations/api/orders/order-schemas";

export const adminOrderRowSchema = z.object({
  id: orderIdSchema,
  number: z.string().min(1),
  placedAt: isoDateTimeSchema,
  status: orderStatusSchema,
  customer: z.object({ name: z.string(), phone: z.string() }),
  itemCount: z.int().positive(),
  total: moneySchema,
  ...orderRowExtras,
});

// GET /admin/orders/counts: all orders, whatever the filters. toConfirm shows in the sidebar.
export const orderCountsSchema = z.object({
  toConfirm: z.int().nonnegative(),
  // Asked for in BACKEND-ADMIN.md; until the backend sends it the tab shows no number.
  toPack: z.int().nonnegative().optional(),
  toShip: z.int().nonnegative(),
  onTheWay: z.int().nonnegative(),
  failed: z.int().nonnegative(),
  toCall: z.int().nonnegative().optional(),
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
  /** Written by the person asking: may be changed and deleted (BACKEND-ADMIN §22). */
  mine: z.boolean().optional(),
});

// GET /admin/orders/{id}: the customer's order plus what only staff see.
export const adminOrderSchema = orderSchema.extend({
  address: storedAddressSchema,
  /** `id`: needed for returns (BACKEND-ADMIN §6); missing until the backend sends it. */
  lines: z
    .array(orderLineSchema.extend({ id: z.string().min(1).optional() }))
    .min(1),
  version: z.int().positive(),
  /** Ordered without an account. */
  guest: z.boolean(),
  cancelReason: z.string().nullable(),
  notes: z.array(orderNoteSchema),
  source: orderRowExtras.source,
  tags: orderRowExtras.tags,
  assignee: orderRowExtras.assignee,
  calls: z.array(orderCallSchema).optional(),
  /** Why staff gave a discount; only staff see it. */
  discountReason: z.string().nullish(),
  billing: orderBillingSchema.optional(),
  /** The customer behind the phone number (BACKEND-ADMIN §5); missing until that part exists. */
  customer: z
    .object({
      id: z.string().min(1).max(120),
      refused: z.int().nonnegative(),
      blocked: z.boolean(),
    })
    .optional(),
});
