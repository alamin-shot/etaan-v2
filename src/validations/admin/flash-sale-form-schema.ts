import { z } from "zod";

import { DISCOUNT_LIMITS as MAX } from "@/constants/admin/discounts";
import { momentSchema } from "@/validations/admin/moment-schema";
import { bannerFormSchema } from "@/validations/admin/promo-extra-form-schemas";
import {
  endsLater,
  isWithin,
  startMoment,
} from "@/validations/admin/promo-time-schemas";
import type { DiscountErrors } from "@/types/forms/admin-discount";

export const createFlashSaleFormSchema = (t: DiscountErrors) =>
  z
    .object({
      title: z.string().trim().min(1, t.title).max(MAX.title, t.title),
      startsAt: startMoment(t),
      endsAt: momentSchema.refine(({ day }) => day !== "", {
        path: ["day"],
        message: t.ends,
      }),
      perCustomerLimit: z
        .string()
        .trim()
        .refine((v) => isWithin(v, MAX.perCustomer), t.perCustomer),
      items: z
        .array(
          z
            .object({
              productId: z.string(),
              name: z.string(),
              price: z.number(),
              salePrice: z.number().nullable(),
            })
            .refine(
              (i) => (i.salePrice ?? 0) > 0 && (i.salePrice ?? 0) < i.price,
              {
                path: ["salePrice"],
                message: t.salePrice,
              },
            ),
        )
        .min(1, t.items)
        .max(MAX.items, t.items),
      banner: bannerFormSchema(t, false),
    })
    .refine(endsLater, { path: ["endsAt", "day"], message: t.ends });
