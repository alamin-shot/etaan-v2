import { z } from "zod";

import {
  COURIER_LIMITS as MAX,
  PARCEL_STATES,
  TRACKING_PLACE,
} from "@/constants/admin/delivery";
import { emptyIsUnset, listOf } from "@/validations/api/admin/list-query";
import {
  isoDateTimeSchema,
  moneySchema,
} from "@/validations/api/common-schemas";
import { orderIdSchema } from "@/validations/api/orders/order-schemas";

export const courierIdSchema = z.string().regex(/^[a-zA-Z0-9_-]{1,60}$/);
const fee = z.int().min(0).multipleOf(100);
const version = z.int().positive();

/** "https://…/{number}": the shop puts the tracking number in. */
export const trackingLinkSchema = z
  .string()
  .max(MAX.link)
  .regex(/^https:\/\/[^\s]+$/)
  .refine((link) => link.includes(TRACKING_PLACE));

export const courierWriteSchema = z.object({
  name: z.string().trim().min(1).max(MAX.name),
  phone: z.string().trim().max(MAX.phone),
  trackingLink: trackingLinkSchema.or(z.literal("")),
  /** What the courier charges the shop, in poisha; customers never see it. */
  fees: z.object({ inside_dhaka: fee, outside_dhaka: fee }),
  active: z.boolean(),
});

// GET /admin/couriers (BACKEND-ADMIN §15): all of them, active first, then by name.
export const courierSchema = courierWriteSchema.extend({
  id: courierIdSchema,
  version,
});
export const courierListSchema = z.object({ items: z.array(courierSchema) });
export const courierUpdateSchema = courierWriteSchema.extend({ version });

// GET /admin/parcels: what couriers carry right now, the latest ones first.
export const parcelQuerySchema = z.object({
  q: emptyIsUnset(z.string().trim().max(60)),
  courier: emptyIsUnset(courierIdSchema),
  state: emptyIsUnset(z.enum(PARCEL_STATES)),
  page: emptyIsUnset(z.coerce.number().int().min(1).max(10_000)).default(1),
});

export const parcelListSchema = listOf(
  z.object({
    order: z.object({ id: orderIdSchema, number: z.string() }),
    customer: z.object({ name: z.string(), phone: z.string() }),
    courier: z.object({ id: courierIdSchema, name: z.string() }),
    trackingNumber: z.string(),
    url: z
      .url({ protocol: /^https$/ })
      .max(400)
      .nullable(),
    state: z.enum(PARCEL_STATES),
    shippedAt: isoDateTimeSchema,
    /** Whole days since it was shipped. */
    days: z.int().nonnegative(),
    toCollect: moneySchema,
  }),
);
