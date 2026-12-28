import { z } from "zod";

import { STORE_LIMITS } from "@/constants/admin/settings";
import { imageSchema } from "@/validations/api/common-schemas";

const text = (max: number) => z.string().trim().max(max);
const link = z
  .url({ protocol: /^https$/ })
  .max(STORE_LIMITS.link)
  .or(z.literal(""));
const version = z.int().positive();
// Whole Taka in poisha (D-202).
const amount = z.int().min(0).multipleOf(100);
const days = z.int().min(1).max(30);

// The shop's own details (BACKEND-ADMIN §3).
export const storeSchema = z.object({
  name: text(STORE_LIMITS.name).min(1),
  phone: text(STORE_LIMITS.phone),
  email: z.email().max(254).or(z.literal("")),
  address: text(STORE_LIMITS.address),
  openingHours: text(STORE_LIMITS.openingHours),
  social: z.object({
    facebook: link,
    instagram: link,
    youtube: link,
    tiktok: link,
  }),
  /** Plan 27; missing until the backend has them. */
  logo: imageSchema.nullish(),
  icon: imageSchema.nullish(),
});

// Both zones, always. At least one day: the shop shows "1–2 days".
export const deliverySettingsSchema = z.object({
  zones: z
    .array(
      z.object({
        id: z.enum(["inside_dhaka", "outside_dhaka"]),
        name: text(STORE_LIMITS.name).min(1),
        fee: amount,
        etaDays: z
          .object({ min: days, max: days })
          .refine(({ min, max }) => min <= max),
      }),
    )
    .length(2),
  freeShippingThreshold: amount,
  codMaxAmount: amount,
});

export const storeWriteSchema = storeSchema.extend({ version });
export const deliveryWriteSchema = deliverySettingsSchema.extend({ version });

// What new invoices say (BACKEND-ADMIN §14). VAT is a part of the prices, never added on top.
export const invoiceSettingsSchema = z.object({
  bin: z
    .string()
    .regex(/^\d{13}$/)
    .or(z.literal("")),
  vatPercent: z.number().positive().max(100).nullable(),
  version,
});

// GET /admin/settings and the answer to both writes.
export const settingsSchema = z.object({
  store: storeWriteSchema,
  delivery: deliveryWriteSchema,
  /** Missing until the backend has invoices. */
  invoice: invoiceSettingsSchema.optional(),
});
