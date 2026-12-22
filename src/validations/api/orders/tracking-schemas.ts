import { z } from "zod";

import { bdPhoneSchema } from "@/validations/api/auth/fields";
import {
  orderIdSchema,
  orderSchema,
} from "@/validations/api/orders/order-schemas";

// As printed on the order page; typed in any case, with spaces around it.
export const orderNumberSchema = (message?: string) =>
  z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^[A-Z0-9-]{4,24}$/, message);

// POST /orders/track (D-032, L9): both must match one order.
export const orderTrackRequestSchema = z.object({
  orderNumber: orderNumberSchema(),
  phone: bdPhoneSchema,
});

// What a tracked order shows: where the parcel is, and nothing about the customer.
export const orderTrackingSchema = orderSchema.pick({
  number: true,
  placedAt: true,
  status: true,
  timeline: true,
  courier: true,
});

// POST /orders/claim (D-230, D-232), right after a sign-in.
export const orderClaimRequestSchema = z.object({
  orderId: orderIdSchema.optional(),
});

export const orderClaimResponseSchema = z.object({
  linked: z.array(orderIdSchema),
});
