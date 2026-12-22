import "server-only";

import { getOwn } from "@/services/checkout/get-own";
import {
  orderIdSchema,
  orderSchema,
} from "@/validations/api/orders/order-schemas";

// Server: one order of this visitor, or null (unknown or someone else's).
export async function getOrder(id: string, returnTo: string) {
  if (!orderIdSchema.safeParse(id).success) return null;
  return getOwn(`/orders/${id}`, orderSchema, returnTo);
}
