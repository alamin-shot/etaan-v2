import { z } from "zod";

import {
  DISCOUNT_CODE,
  DISCOUNT_KINDS,
  DISCOUNT_LIMITS as MAX,
} from "@/constants/admin/discounts";
import { fromMoment } from "@/lib/date/moment";
import { momentSchema } from "@/validations/admin/moment-schema";
import type { DiscountErrors } from "@/types/forms/admin-discount";

const isWithin = (text: string, max: number) =>
  /^\d+$/.test(text) && Number(text) >= 1 && Number(text) <= max;

// The end is empty or later than the start.
const endsLater = (v: {
  startsAt: z.infer<typeof momentSchema>;
  endsAt: z.infer<typeof momentSchema>;
}) => {
  const [start, end] = [fromMoment(v.startsAt), fromMoment(v.endsAt)];
  return !start || !end || end > start;
};

const start = (t: DiscountErrors) =>
  momentSchema.refine(({ day }) => day !== "", {
    path: ["day"],
    message: t.starts,
  });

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
      startsAt: start(t),
      endsAt: momentSchema,
      usageLimit: limit(t),
      perPhoneLimit: limit(t),
      excludeSaleItems: z.boolean(),
      active: z.boolean(),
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

export const createFlashSaleFormSchema = (t: DiscountErrors) =>
  z
    .object({
      title: z.string().trim().min(1, t.title).max(MAX.title, t.title),
      startsAt: start(t),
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
    })
    .refine(endsLater, { path: ["endsAt", "day"], message: t.ends });
