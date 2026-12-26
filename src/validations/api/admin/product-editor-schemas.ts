import { z } from "zod";

import { PRODUCT_LIMITS as MAX } from "@/constants/admin/products";
import { PRODUCT_STATUSES } from "@/constants/catalog/product-status";
import { isSlug } from "@/lib/catalog/is-slug";
import { isoDateTimeSchema } from "@/validations/api/common-schemas";
import {
  photoRefSchema,
  photoRuleBroken,
  photoSchema,
} from "@/validations/api/admin/product-photo-schemas";
import { PHOTO_LIMITS } from "@/constants/admin/media";
import { STOCK_LIMITS } from "@/constants/admin/products";
import { stockLineSchema } from "@/validations/api/admin/product-stock-schemas";

const code = z.string().regex(/^[a-z0-9_/-]{1,80}$/);
const PHOTOS_MAX = PHOTO_LIMITS.perColour * MAX.colours;
const lines = z
  .array(z.string().trim().min(1).max(MAX.detail))
  .max(MAX.details)
  .optional();
const unique = (list: string[]) => new Set(list).size === list.length;

// What staff edit (POST /admin/products, PATCH /admin/products/{id}, D-262). Money in poisha,
// whole Taka (D-202).
export const productFieldsSchema = z.object({
  name: z.string().trim().min(2).max(MAX.name),
  slug: z.string().refine(isSlug),
  description: z.string().trim().min(1).max(MAX.description),
  categoryId: code,
  ageGroup: code.nullable(),
  productType: code,
  fit: code.nullable(),
  season: code.nullable(),
  status: z.enum(PRODUCT_STATUSES),
  colours: z.array(code).min(1).max(MAX.colours).refine(unique),
  sizes: z.array(z.string().min(1).max(20)).min(1).max(20).refine(unique),
  price: z.int().positive().multipleOf(100),
  compareAtPrice: z.int().positive().multipleOf(100).nullable(),
  lowStockThreshold: z.int().min(0).max(STOCK_LIMITS.thresholdMax),
  // BACKEND-ADMIN §9: missing until both sides have them.
  details: lines,
  care: lines,
  modelInfo: z
    .object({
      sizeWorn: z.string().min(1).max(20),
      heightCm: z.int().min(MAX.heightMin).max(MAX.heightMax),
    })
    .nullish(),
  // BACKEND-ADMIN §17: a draft that goes live by itself.
  publishAt: isoDateTimeSchema.nullish(),
});

// Photos are checked against the colours and the status (L1, D-264).
export const productEditableSchema = productFieldsSchema
  .extend({
    photos: z.array(photoRefSchema).max(PHOTOS_MAX),
    // Always empty: a product's search text is its name and description (D-309).
    seoTitle: z.literal(""),
    seoDescription: z.literal(""),
  })
  .refine((p) => p.compareAtPrice === null || p.compareAtPrice > p.price, {
    path: ["compareAtPrice"],
  })
  .refine((p) => !p.modelInfo || p.sizes.includes(p.modelInfo.sizeWorn), {
    path: ["modelInfo"],
  })
  .refine(
    (p) =>
      photoRuleBroken({ ...p, status: p.publishAt ? "active" : p.status }) ===
      null,
    { path: ["photos"] },
  );

export const productUpdateSchema = productEditableSchema.and(
  z.object({ version: z.int().positive() }),
);

// GET/PATCH/POST answer: the editable fields + what only the server sets.
export const adminProductDetailSchema = productFieldsSchema.extend({
  photos: z.array(photoSchema),
  // Every SKU's stock (colour × size), read-only here: saved through the stock endpoint (L2).
  // `barcode`: a short number for the label (BACKEND-ADMIN §17); without it the SKU code is printed.
  stock: z.array(
    stockLineSchema.extend({ barcode: z.string().max(20).optional() }),
  ),
  id: z.string().min(1).max(80),
  version: z.int().positive(),
  // Only drafts never published may be deleted (D-257 Q4).
  deletable: z.boolean(),
  formerSlugs: z.array(z.string()),
  updatedAt: isoDateTimeSchema,
});

export const productIdSchema = z.string().regex(/^[a-z0-9_-]{1,80}$/);
