import { z } from "zod";

import {
  PRODUCT_BADGES,
  STOCK_STATUSES,
} from "@/constants/catalog/product-flags";
import { imageSchema, moneySchema } from "@/validations/api/common-schemas";

export const colourSchema = z.object({
  code: z.string(),
  name: z.string(),
  swatch: z.string(),
});

export const stockStatusSchema = z.enum(STOCK_STATUSES);

// One product in a grid or rail (API-CONTRACTS, D-137).
export const productCardSchema = z.object({
  id: z.string(),
  slug: z.string(),
  name: z.string(),
  image: imageSchema,
  hoverImage: imageSchema.optional(),
  price: moneySchema,
  compareAtPrice: moneySchema.optional(),
  badges: z.array(z.enum(PRODUCT_BADGES)),
  colours: z.array(colourSchema),
  availability: stockStatusSchema,
  fitLabel: z.string().optional(),
});

export const productCardListSchema = z.array(productCardSchema);
