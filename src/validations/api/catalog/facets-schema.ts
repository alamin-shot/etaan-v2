import { z } from "zod";

import { moneySchema } from "@/validations/api/common-schemas";

const facetValueSchema = z.object({
  code: z.string(),
  label: z.string(),
  count: z.int().nonnegative(),
});

// Filter options with counts (D-137). Colours carry their swatch hex.
export const facetsSchema = z.object({
  size: z.array(facetValueSchema),
  colour: z.array(facetValueSchema.extend({ swatch: z.string() })),
  price: z.object({ min: moneySchema, max: moneySchema }),
  fit: z.array(facetValueSchema),
  productType: z.array(facetValueSchema),
  season: z.array(facetValueSchema),
});
