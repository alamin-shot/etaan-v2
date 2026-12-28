import { z } from "zod";

import {
  DISCOUNT_CODE,
  DISCOUNT_KINDS,
  DISCOUNT_LIMITS as MAX,
} from "@/constants/admin/discounts";
import { momentSchema } from "@/validations/admin/moment-schema";
import {
  bannerFormSchema,
  scopeFormSchema,
} from "@/validations/admin/promo-extra-form-schemas";
import {
  endsLater,
  isWithin,
  startMoment,
} from "@/validations/admin/promo-time-schemas";
import type { DiscountErrors } from "@/types/forms/admin-discount";

const limit = (t: DiscountErrors) =>
  z
    .string()
    .trim()
    .refine((v) => v === "" || isWithin(v, MAX.uses), t.limit);

export const createDiscountFormSchema = (t: DiscountErrors) =>
  z
    .object({
      code: z.string().trim().toUpperCase().regex(DISCOUNT_CODE, t.code),
      kind: z.enum(DISCOUNT_KINDS),
      percent: z.string().trim(),
      amount: z.number().nullable(),
      maxDiscount: z.number().nullable(),
      minSpend: z.number().nullable(),
      startsAt: startMoment(t),
      endsAt: momentSchema,
      usageLimit: limit(t),
      perPhoneLimit: limit(t),
      excludeSaleItems: z.boolean(),
      active: z.boolean(),
      scope: scopeFormSchema(t),
      banner: bannerFormSchema(t, true),
    })
    .refine(
      (v) => v.kind !== "percent" || isWithin(v.percent, MAX.percentMax),
      {
        path: ["percent"],
        message: t.percent,
      },
    )
    .refine((v) => v.kind !== "amount" || (v.amount ?? 0) > 0, {
      path: ["amount"],
      message: t.amount,
    })
    .refine(endsLater, { path: ["endsAt", "day"], message: t.ends });
