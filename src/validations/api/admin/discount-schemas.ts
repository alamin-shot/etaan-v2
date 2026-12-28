import { z } from "zod";

import {
  DISCOUNT_CODE,
  DISCOUNT_KINDS,
  DISCOUNT_LIMITS as MAX,
  DISCOUNT_STATUSES,
} from "@/constants/admin/discounts";
import { emptyIsUnset, listOf } from "@/validations/api/admin/list-query";
import {
  codeBannerSchema,
  scopeSchema,
  scopeWriteSchema,
} from "@/validations/api/admin/promo-extra-schemas";
import {
  isoDateTimeSchema,
  moneySchema,
} from "@/validations/api/common-schemas";

const taka = z.int().positive().multipleOf(100).nullable();
const uses = z.int().positive().max(MAX.uses).nullable();

// GET /admin/discounts (BACKEND-ADMIN §7).
export const discountQuerySchema = z.object({
  q: emptyIsUnset(z.string().trim().max(20)),
  status: emptyIsUnset(z.enum(DISCOUNT_STATUSES)),
  page: emptyIsUnset(z.coerce.number().int().min(1).max(10_000)).default(1),
});

const discountFields = z.object({
  code: z.string().regex(DISCOUNT_CODE),
  kind: z.enum(DISCOUNT_KINDS),
  value: z.int().nonnegative(),
  maxDiscount: taka,
  minSpend: taka,
  startsAt: isoDateTimeSchema,
  endsAt: isoDateTimeSchema.nullable(),
  usageLimit: uses,
  perPhoneLimit: uses,
  excludeSaleItems: z.boolean(),
  active: z.boolean(),
  banner: codeBannerSchema,
});

// The value fits its kind: percent 1–90, whole Taka, or 0 for free delivery.
export const discountWriteSchema = discountFields
  .extend({ scope: scopeWriteSchema.optional() })
  .refine(
    ({ kind, value }) =>
      kind === "percent"
        ? value >= 1 && value <= MAX.percentMax
        : kind === "amount"
          ? value > 0 && value % 100 === 0
          : value === 0,
    { path: ["value"] },
  )
  .refine((d) => d.kind === "percent" || d.maxDiscount === null, {
    path: ["maxDiscount"],
  })
  .refine((d) => d.endsAt === null || d.endsAt > d.startsAt, {
    path: ["endsAt"],
  });

export const discountUpdateSchema = discountWriteSchema.and(
  z.object({ version: z.int().positive() }),
);

export const discountSchema = discountFields.extend({
  scope: scopeSchema.optional(),
  id: z.string().min(1).max(120),
  version: z.int().positive(),
  status: z.enum(DISCOUNT_STATUSES),
  used: z.int().nonnegative(),
  givenAway: moneySchema,
});

export const discountListSchema = listOf(discountSchema);
