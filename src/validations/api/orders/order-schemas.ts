import { z } from "zod";

import { PAYMENT_METHODS } from "@/constants/checkout/checkout";
import {
  DELIVERY_STATUSES,
  MONEY_STATUSES,
} from "@/constants/orders/order-status";
import { cartLineSchema } from "@/validations/api/cart/cart-schemas";
import { appliedDiscountSchema } from "@/validations/api/cart/discount-schemas";
import { addressSchema } from "@/validations/api/checkout/address-schema";
import {
  isoDateTimeSchema,
  moneySchema,
} from "@/validations/api/common-schemas";

// What a checkout and an order show of each item, at the price agreed.
export const orderLineSchema = cartLineSchema.pick({
  skuId: true,
  product: true,
  colour: true,
  size: true,
  qty: true,
  unitPrice: true,
  lineTotal: true,
});

export const orderDeliverySchema = z.object({
  zone: z.string(),
  zoneName: z.string(),
  etaDays: z.object({ min: z.int().positive(), max: z.int().positive() }),
});

export const orderIdSchema = z.string().regex(/^[a-zA-Z0-9_-]{1,120}$/);

export const orderStatusSchema = z.object({
  delivery: z.enum(DELIVERY_STATUSES),
  money: z.enum(MONEY_STATUSES),
});

// Every delivery step so far, oldest first.
const timelineSchema = z
  .array(z.object({ status: z.enum(DELIVERY_STATUSES), at: isoDateTimeSchema }))
  .min(1);

// Set when the parcel is handed over; the link is the courier's own tracking page.
// `courier` is the courier's id; `name` comes with the couriers list (BACKEND-ADMIN §15).
export const orderCourierSchema = z.object({
  courier: z.string().regex(/^[a-zA-Z0-9_-]{1,60}$/),
  name: z.string().min(1).max(60).optional(),
  trackingNumber: z.string().min(1).max(60),
  url: z
    .url({ protocol: /^https$/ })
    .max(300)
    .nullable(),
});

const orderHeadShape = {
  id: orderIdSchema,
  number: z.string().min(1),
  placedAt: isoDateTimeSchema,
  status: orderStatusSchema,
};

// GET /orders/{id}: only for the device that ordered or the signed-in owner.
export const orderSchema = z.object({
  ...orderHeadShape,
  timeline: timelineSchema,
  courier: orderCourierSchema.nullable(),
  paymentMethod: z.enum(PAYMENT_METHODS),
  lines: z.array(orderLineSchema).min(1),
  address: addressSchema,
  delivery: orderDeliverySchema,
  pricing: z.object({
    subtotal: moneySchema,
    discount: appliedDiscountSchema,
    delivery: moneySchema,
    total: moneySchema,
  }),
  /** The cash the courier still has to take; missing: the whole total (BACKEND-ADMIN §14). */
  toCollect: moneySchema.optional(),
});

// GET /orders: one row of "My orders", newest first.
export const orderSummarySchema = z.object({
  ...orderHeadShape,
  itemCount: z.int().positive(),
  image: orderLineSchema.shape.product.shape.image,
  total: moneySchema,
});
