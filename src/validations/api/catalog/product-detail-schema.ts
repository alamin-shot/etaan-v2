import { z } from "zod";

import { PRODUCT_BADGES } from "@/constants/catalog/product-flags";
import { imageSchema, linkSchema } from "@/validations/api/common-schemas";
import { colourSchema } from "@/validations/api/catalog/product-card-schema";

const optionSchema = z.object({ code: z.string(), label: z.string() });

// GET /catalog/products/{slug}. Prices and stock are NOT here: they come from /availability (~60 s, D-068).
export const productDetailSchema = z.object({
  id: z.string(),
  slug: z.string(),
  name: z.string(),
  description: z.string(),
  // Optional search-result title and description (D-262); else the name and description.
  seoTitle: z.string().optional(),
  seoDescription: z.string().optional(),
  details: z.array(z.string()),
  care: z.array(z.string()),
  productType: optionSchema,
  fit: optionSchema.optional(),
  season: optionSchema.optional(),
  modelInfo: z
    .object({ sizeWorn: z.string(), heightCm: z.int().positive() })
    .optional(),
  colours: z.array(
    colourSchema.extend({ images: z.array(imageSchema).min(1) }),
  ),
  sizes: z.array(optionSchema),
  skus: z.array(
    z.object({ id: z.string(), colour: z.string(), size: z.string() }),
  ),
  badges: z.array(z.enum(PRODUCT_BADGES)),
  sizeGuideId: z.string(),
  categoryPaths: z.array(z.array(z.string()).min(1)).min(1),
  breadcrumbs: z.array(linkSchema),
});
