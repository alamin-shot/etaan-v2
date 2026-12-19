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

const code = z.string().regex(/^[a-z0-9_/-]{1,80}$/);
const PHOTOS_MAX = PHOTO_LIMITS.perColour * MAX.colours;
const unique = (list: string[]) => new Set(list).size === list.length;

// What staff edit (POST /admin/products, PATCH /admin/products/{id}, D-262). Money in poisha,
// whole Taka (D-202). Empty SEO text = use the name / description.
const productFieldsSchema = z.object({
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
  seoTitle: z.string().trim().max(MAX.seoTitle),
  seoDescription: z.string().trim().max(MAX.seoDescription),
});

// Photos are checked against the colours and the status (L1, D-264).
export const productEditableSchema = productFieldsSchema
  .extend({ photos: z.array(photoRefSchema).max(PHOTOS_MAX) })
  .refine((p) => p.compareAtPrice === null || p.compareAtPrice > p.price, {
    path: ["compareAtPrice"],
  })
  .refine((p) => photoRuleBroken(p) === null, { path: ["photos"] });

export const productUpdateSchema = productEditableSchema.and(
  z.object({ version: z.int().positive() }),
);

// GET/PATCH/POST answer: the editable fields + what only the server sets.
export const adminProductDetailSchema = productFieldsSchema.extend({
  photos: z.array(photoSchema),
  id: z.string().min(1).max(80),
  version: z.int().positive(),
  // Only drafts never published may be deleted (D-257 Q4).
  deletable: z.boolean(),
  formerSlugs: z.array(z.string()),
  updatedAt: isoDateTimeSchema,
});

export const productIdSchema = z.string().regex(/^[a-z0-9_-]{1,80}$/);
