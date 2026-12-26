import { z } from "zod";

import { ORDER_DESK_LIMITS } from "@/constants/admin/order-desk";
import {
  DELIVERY_STATUSES,
  MONEY_STATUSES,
} from "@/constants/orders/order-status";
import { orderSourceSchema } from "@/validations/api/admin/order-extra-schemas";
import { adminOrderQuerySchema } from "@/validations/api/admin/order-query-schemas";
import {
  isoDateTimeSchema,
  moneySchema,
} from "@/validations/api/common-schemas";

export const orderExportQuerySchema = adminOrderQuerySchema.omit({
  page: true,
});

const text = z.string();

// GET /admin/orders/export: the filtered orders with everything a courier or an accountant needs.
export const orderExportSchema = z.object({
  items: z
    .array(
      z.object({
        number: text,
        placedAt: isoDateTimeSchema,
        source: orderSourceSchema,
        delivery: z.enum(DELIVERY_STATUSES),
        money: z.enum(MONEY_STATUSES),
        name: text,
        phone: text,
        district: text,
        area: text,
        street: text,
        note: text,
        /** "2 × Linen shirt, White, M; 1 × …" */
        items: text,
        subtotal: moneySchema,
        discount: moneySchema,
        deliveryFee: moneySchema,
        total: moneySchema,
        toCollect: moneySchema,
        courier: text.nullable(),
        trackingNumber: text.nullable(),
      }),
    )
    .max(ORDER_DESK_LIMITS.exportRows),
});
