import { z } from "zod";

import { AUDIENCES } from "@/constants/catalog/audiences";
import { CATEGORY_KINDS } from "@/constants/catalog/product-flags";
import { PRODUCT_STATUSES } from "@/constants/catalog/product-status";
import type {
  MockCategory,
  MockProduct,
  MockStockOverlay,
} from "@/types/mocks/catalog";

// The catalogue overlay comes back from the mock store as `unknown`: every read is checked.
const poisha = z.number().int().nonnegative();

export const mockProductSchema: z.ZodType<MockProduct> = z.object({
  id: z.string(),
  slug: z.string(),
  name: z.string(),
  colours: z.array(z.string()).min(1).max(6),
  fit: z.string().optional(),
  season: z.string().optional(),
  soldOut: z.boolean().optional(),
  extraCategories: z.array(z.string()).optional(),
  audience: z.enum(AUDIENCES),
  categories: z.array(z.string()).min(1),
  productType: z.string(),
  sizeSet: z.string(),
  sizes: z.array(z.string()),
  price: poisha,
  compareAtPrice: poisha.optional(),
  flashPrice: poisha.optional(),
  publishedAt: z.string(),
  salesRank: z.number(),
  status: z.enum(PRODUCT_STATUSES),
  version: z.number().int().positive(),
  updatedAt: z.string().optional(),
  description: z.string().optional(),
  seoTitle: z.string().optional(),
  seoDescription: z.string().optional(),
  formerSlugs: z.array(z.string()).optional(),
  neverPublished: z.boolean().optional(),
  photos: z
    .array(
      z.object({
        mediaId: z.string(),
        colour: z.string(),
        alt: z.string(),
        src: z.string(),
        width: z.number().int().positive(),
        height: z.number().int().positive(),
      }),
    )
    .optional(),
  stock: z.record(z.string(), z.number().int().nonnegative()).optional(),
  lowStockThreshold: z.number().int().nonnegative().optional(),
});

export const mockCategorySchema: z.ZodType<MockCategory> = z.object({
  id: z.string(),
  kind: z.enum(CATEGORY_KINDS),
  name: z.string(),
  description: z.string(),
  parentId: z.string().optional(),
  rule: z.enum(["new", "best_sellers", "sale"]).optional(),
  seoTitle: z.string().optional(),
  seoDescription: z.string().optional(),
  hidden: z.boolean().optional(),
  sizeSet: z.string().optional(),
  formerIds: z.array(z.string()).optional(),
  version: z.number().int().positive().optional(),
});

export const mockProductListSchema = z.array(mockProductSchema);
export const mockCategoryListSchema = z.array(mockCategorySchema);
export const mockStockOverlaySchema: z.ZodType<MockStockOverlay> = z.record(
  z.string(),
  z.number().int().nonnegative(),
);
