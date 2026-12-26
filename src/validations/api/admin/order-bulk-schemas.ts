import { z } from "zod";

import { ORDER_DESK_LIMITS } from "@/constants/admin/order-desk";
import { addressSchema } from "@/validations/api/checkout/address-schema";
import {
  orderCourierSchema,
  orderIdSchema,
} from "@/validations/api/orders/order-schemas";

const many = <T extends z.ZodType>(item: T) =>
  z.array(item).min(1).max(ORDER_DESK_LIMITS.bulk);

const { courier, trackingNumber } = orderCourierSchema.shape;

// POST /admin/orders/bulk (BACKEND-ADMIN §13): one step for several orders; every parcel has its own
// tracking number.
export const orderBulkSchema = z.discriminatedUnion("to", [
  z.object({ to: z.literal("confirmed"), ids: many(orderIdSchema) }),
  z.object({ to: z.literal("packed"), ids: many(orderIdSchema) }),
  z.object({
    to: z.literal("shipped"),
    courier,
    parcels: many(z.object({ id: orderIdSchema, trackingNumber })),
  }),
]);

// Each order on its own: what worked and what didn't, with the reason as a code.
export const orderBulkResultSchema = z.object({
  done: z.array(orderIdSchema),
  failed: z.array(
    z.object({ id: orderIdSchema, number: z.string(), code: z.string() }),
  ),
});

// POST /admin/orders/customer: who has this number; null for a new customer.
export const phoneLookupResultSchema = z.object({
  customer: z
    .object({
      id: z.string().min(1).max(120),
      name: z.string(),
      orders: z.int().nonnegative(),
      refused: z.int().nonnegative(),
      blocked: z.boolean(),
      address: addressSchema.nullable(),
    })
    .nullable(),
});
