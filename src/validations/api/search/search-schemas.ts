import { z } from "zod";

import { categorySummarySchema } from "@/validations/api/catalog/category-schemas";
import { productCardSchema } from "@/validations/api/catalog/product-card-schema";
import { productFiltersSchema } from "@/validations/api/catalog/product-query-schema";
import { localeSchema } from "@/validations/api/locale-schema";

const queryText = z.string().trim().max(100);

// GET /search: same filters as the listing plus the text.
export const searchQuerySchema = productFiltersSchema.extend({
  q: queryText.min(1),
});

// GET /search/suggest: at least 2 characters (API-CONTRACTS).
export const suggestQuerySchema = z.object({
  locale: localeSchema,
  q: queryText.min(2),
});

// `parentName` = the audience ("Men"), so equal names can be told apart (D-221).
export const suggestResultSchema = z.object({
  products: z
    .array(
      productCardSchema.pick({
        id: true,
        slug: true,
        name: true,
        image: true,
        price: true,
        compareAtPrice: true,
      }),
    )
    .max(6),
  categories: z
    .array(
      categorySummarySchema
        .pick({ name: true, href: true })
        .extend({ parentName: z.string().optional() }),
    )
    .max(5),
});
