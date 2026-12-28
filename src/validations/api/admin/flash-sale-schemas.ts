import { z } from "zod";

import {
  DISCOUNT_LIMITS as MAX,
  FLASH_STATUSES,
} from "@/constants/admin/discounts";
import { emptyIsUnset, listOf } from "@/validations/api/admin/list-query";
import { saleBannerSchema } from "@/validations/api/admin/promo-extra-schemas";
import {
  isoDateTimeSchema,
  moneySchema,
} from "@/validations/api/common-schemas";

const id = z.string().min(1).max(120);

// GET /admin/flash-sales (BACKEND-ADMIN §8).
export const flashSaleQuerySchema = z.object({
  page: emptyIsUnset(z.coerce.number().int().min(1).max(10_000)).default(1),
});

const flashFields = z.object({
  title: z.string().trim().min(1).max(MAX.title),
  startsAt: isoDateTimeSchema,
  endsAt: isoDateTimeSchema,
  perCustomerLimit: z.int().min(1).max(MAX.perCustomer),
  banner: saleBannerSchema,
});

// The normal prices are the backend's: only the sale price is sent (§18.2).
export const flashSaleWriteSchema = flashFields
  .extend({
    items: z
      .array(
        z.object({
          productId: id,
          salePrice: z.int().positive().multipleOf(100),
        }),
      )
      .min(1)
      .max(MAX.items),
  })
  .refine(({ startsAt, endsAt }) => endsAt > startsAt, { path: ["endsAt"] });

export const flashSaleUpdateSchema = flashSaleWriteSchema.and(
  z.object({ version: z.int().positive() }),
);

const flashRowSchema = flashFields.extend({
  id,
  version: z.int().positive(),
  status: z.enum(FLASH_STATUSES),
});

export const flashSaleListSchema = listOf(flashRowSchema);

export const flashSaleSchema = flashRowSchema.extend({
  items: z.array(
    z.object({
      productId: id,
      name: z.string(),
      price: moneySchema,
      salePrice: z.int().positive(),
    }),
  ),
});

// Which products are the problem in OVERLAP.
export const overlapMetaSchema = z.object({ productIds: z.array(id) });
