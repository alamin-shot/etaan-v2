import { z } from "zod";

import { STORE_LIMITS } from "@/constants/admin/settings";
import { formImageSchema } from "@/validations/admin/form-image-schema";
import { storeSchema } from "@/validations/api/admin/settings-schemas";
import type { SettingsErrors } from "@/types/forms/admin-settings";

const PHONE = /^(\+?\d[\d\s-]{5,24})?$/;

export function createStoreFormSchema(t: SettingsErrors) {
  const text = (max: number) => z.string().trim().max(max, t.tooLong);
  const { email, social } = storeSchema.shape;
  const link = z
    .string()
    .trim()
    .refine((value) => social.shape.facebook.safeParse(value).success, t.link);
  return z.object({
    name: text(STORE_LIMITS.name).min(1, t.name),
    phone: z.string().trim().regex(PHONE, t.phone),
    email: z
      .string()
      .trim()
      .refine((value) => email.safeParse(value).success, t.email),
    address: text(STORE_LIMITS.address),
    openingHours: text(STORE_LIMITS.openingHours),
    social: z.object({
      facebook: link,
      instagram: link,
      youtube: link,
      tiktok: link,
    }),
    logo: formImageSchema.nullish(),
    icon: formImageSchema.nullish(),
  });
}

// Days are typed as text and sent as numbers.
export function createDeliveryFormSchema(t: SettingsErrors) {
  const amount = z
    .number()
    .nullable()
    .refine((value) => value !== null && value % 100 === 0, t.amount);
  const days = z.string().regex(/^([1-9]|[12]\d|30)$/, t.days);
  return z.object({
    zones: z.array(
      z
        .object({
          id: z.enum(["inside_dhaka", "outside_dhaka"]),
          name: z.string().trim().min(1, t.name).max(STORE_LIMITS.name, t.name),
          fee: amount,
          min: days,
          max: days,
        })
        .refine((zone) => Number(zone.min) <= Number(zone.max), {
          path: ["max"],
          message: t.order,
        }),
    ),
    freeShippingThreshold: amount,
    codMaxAmount: amount,
  });
}
