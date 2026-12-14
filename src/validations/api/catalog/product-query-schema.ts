import { z } from "zod";

import {
  PAGE_SIZE_DEFAULT,
  PAGE_SIZE_MAX,
} from "@/constants/catalog/pagination";
import { PRODUCT_SORTS } from "@/constants/catalog/product-sorts";
import { isCategoryPath, isSlug } from "@/lib/catalog/is-slug";
import { localeSchema } from "@/validations/api/locale-schema";
import {
  booleanFlagSchema,
  codeListSchema,
  pageNumberSchema,
  poishaFilterSchema,
} from "@/validations/api/query-helpers";

// Filters shared by GET /catalog/products and GET /search (API-CONTRACTS, D-137).
export const productFiltersSchema = z.object({
  locale: localeSchema,
  sort: z.enum(PRODUCT_SORTS).default("relevance"),
  page: pageNumberSchema.default(1),
  pageSize: z.coerce
    .number()
    .int()
    .min(1)
    .max(PAGE_SIZE_MAX)
    .default(PAGE_SIZE_DEFAULT),
  size: codeListSchema,
  colour: codeListSchema,
  fit: codeListSchema,
  productType: codeListSchema,
  season: codeListSchema,
  priceMin: poishaFilterSchema,
  priceMax: poishaFilterSchema,
  inStock: booleanFlagSchema,
});

// GET /catalog/products: `category` is a slash path ("men/shirts", "men/new");
// `flashSale` = only products in that running sale (home strip, D-219).
export const productListQuerySchema = productFiltersSchema.extend({
  category: z.string().refine(isCategoryPath).optional(),
  flashSale: z.string().refine(isSlug).optional(),
});
