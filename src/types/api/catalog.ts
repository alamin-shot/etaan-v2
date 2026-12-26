import type { z } from "zod";

import type { availabilitySchema } from "@/validations/api/catalog/availability-schema";
import type {
  categoryPageSchema,
  categorySummarySchema,
  categoryTreeSchema,
} from "@/validations/api/catalog/category-schemas";
import type { shopCollectionsSchema } from "@/validations/api/catalog/collections-schema";
import type { facetsSchema } from "@/validations/api/catalog/facets-schema";
import type { productCardSchema } from "@/validations/api/catalog/product-card-schema";
import type { productDetailSchema } from "@/validations/api/catalog/product-detail-schema";
import type { productIndexSchema } from "@/validations/api/catalog/product-index-schema";
import type {
  productFiltersSchema,
  productListQuerySchema,
} from "@/validations/api/catalog/product-query-schema";
import type {
  sizeGuideListSchema,
  sizeGuideSchema,
} from "@/validations/api/catalog/size-guide-schemas";
import type { moneySchema } from "@/validations/api/common-schemas";

export type Money = z.infer<typeof moneySchema>;
export type CategorySummary = z.infer<typeof categorySummarySchema>;
export type CategoryTree = z.infer<typeof categoryTreeSchema>;
export type CategoryPage = z.infer<typeof categoryPageSchema>;
export type ShopCollection = z.infer<
  typeof shopCollectionsSchema
>["items"][number];
export type Facets = z.infer<typeof facetsSchema>;
export type ProductCard = z.infer<typeof productCardSchema>;
export type ProductDetail = z.infer<typeof productDetailSchema>;
export type ProductIndex = z.infer<typeof productIndexSchema>;
export type Availability = z.infer<typeof availabilitySchema>;
export type SkuAvailability = Availability[number];
export type SizeGuide = z.infer<typeof sizeGuideSchema>;
export type SizeGuideMeasurement = SizeGuide["measurements"][number];
export type SizeGuideList = z.infer<typeof sizeGuideListSchema>;

// Parsed query (defaults applied) and what a caller may pass before parsing.
export type ProductFilters = z.output<typeof productFiltersSchema>;
export type ProductListQuery = z.output<typeof productListQuerySchema>;
export type ProductListInput = z.input<typeof productListQuerySchema>;
