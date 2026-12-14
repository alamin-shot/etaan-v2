import { z } from "zod";

import { moneySchema } from "@/validations/api/common-schemas";
import { stockStatusSchema } from "@/validations/api/catalog/product-card-schema";

// GET /catalog/products/{slug}/availability: price and stock per SKU (~60 s cache, D-068).
// `qty` only appears when stock is low, so exact stock is never exposed for plenty.
export const availabilitySchema = z.array(
  z.object({
    skuId: z.string(),
    price: moneySchema,
    compareAtPrice: moneySchema.optional(),
    flashSaleId: z.string().optional(),
    stock: z.object({
      status: stockStatusSchema,
      qty: z.int().nonnegative().optional(),
    }),
  }),
);
