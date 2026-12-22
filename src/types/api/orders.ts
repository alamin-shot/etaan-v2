import type { z } from "zod";

import type {
  orderCourierSchema,
  orderLineSchema,
  orderSchema,
  orderSummarySchema,
} from "@/validations/api/orders/order-schemas";
import type {
  orderTrackingSchema,
  orderTrackRequestSchema,
} from "@/validations/api/orders/tracking-schemas";

export type Order = z.infer<typeof orderSchema>;
export type OrderLine = z.infer<typeof orderLineSchema>;
export type OrderCourier = z.infer<typeof orderCourierSchema>;
export type OrderSummary = z.infer<typeof orderSummarySchema>;
export type OrderTracking = z.infer<typeof orderTrackingSchema>;
export type OrderTrackRequest = z.infer<typeof orderTrackRequestSchema>;
