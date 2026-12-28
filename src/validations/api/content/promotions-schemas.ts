import { z } from "zod";

import {
  imageSchema,
  isoDateTimeSchema,
  moneySchema,
  pathSchema,
} from "@/validations/api/common-schemas";

const pictures = z.object({
  desktopImage: imageSchema,
  mobileImage: imageSchema,
});

// GET /promotions/flash-sales/active (D-034).
export const flashSalesSchema = z.array(
  z.object({
    id: z.string(),
    title: z.string(),
    startsAt: isoDateTimeSchema,
    endsAt: isoDateTimeSchema,
    productIds: z.array(z.string()),
    // The collection behind "Shop the sale" (D-219).
    href: pathSchema,
    banner: pictures.nullish(),
  }),
);

// GET /promotions/banners/active: pictures of running codes, newest first (plan 27).
export const promoBannersSchema = z.array(
  pictures.extend({ id: z.string(), href: pathSchema }),
);

// GET /time: server time for countdowns (D-034).
export const serverTimeSchema = z.object({ now: isoDateTimeSchema });

// GET /delivery/zones (D-048).
export const deliveryZonesSchema = z.object({
  zones: z.array(
    z.object({
      id: z.enum(["inside_dhaka", "outside_dhaka"]),
      name: z.string(),
      fee: moneySchema,
      etaDays: z.object({ min: z.int().positive(), max: z.int().positive() }),
    }),
  ),
  freeShippingThreshold: moneySchema,
});
