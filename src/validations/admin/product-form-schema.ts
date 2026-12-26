import { z } from "zod";

import { PRODUCT_LIMITS as MAX } from "@/constants/admin/products";
import { PRODUCT_STATUSES } from "@/constants/catalog/product-status";
import { PHOTO_LIMITS } from "@/constants/admin/media";
import { momentSchema } from "@/validations/admin/moment-schema";
import {
  detailLines,
  isModelHeight,
  photosFit,
} from "@/validations/admin/product-detail-rules";
import type { ProductEditorErrors } from "@/types/forms/admin-product";

const wholeTaka = (value: number | null) =>
  value !== null && value > 0 && value % 100 === 0;

// The product editor form (D-262), with the same limits as the API check. Prices are poisha
// (null while empty); the server checks everything again.
export const createProductFormSchema = (t: ProductEditorErrors) =>
  z
    .object({
      name: z.string().trim().min(2, t.name).max(MAX.name, t.name),
      /** Kept from the saved one; a new one gets it from its name (D-328). */
      slug: z.string(),
      description: z
        .string()
        .trim()
        .min(1, t.description)
        .max(MAX.description, t.description),
      categoryId: z.string().min(1, t.category),
      ageGroup: z.string().nullable(),
      productType: z.string().min(1, t.type),
      fit: z.string().nullable(),
      season: z.string().nullable(),
      status: z.enum(PRODUCT_STATUSES),
      colours: z
        .array(z.string())
        .min(1, t.colours)
        .max(MAX.colours, t.colours),
      sizes: z.array(z.string()).min(1, t.sizes),
      price: z.number().nullable().refine(wholeTaka, t.price),
      compareAtPrice: z
        .number()
        .nullable()
        .refine((v) => v === null || wholeTaka(v), t.price),
      // Typed as text; the editor sends numbers (L2, D-267).
      lowStockThreshold: z.string().regex(/^\d{1,2}$/, t.threshold),
      details: detailLines(t),
      care: detailLines(t),
      modelSize: z.string(),
      modelHeight: z.string().trim(),
      publishAt: momentSchema,
      stock: z.array(
        z.object({
          colour: z.string(),
          size: z.string(),
          qty: z.string().regex(/^\d{1,4}$/, t.stock),
        }),
      ),
      // Shown photos and the stored address/size (only mediaId, colour and alt are sent).
      photos: z.array(
        z.object({
          mediaId: z.string(),
          colour: z.string(),
          alt: z
            .string()
            .trim()
            .min(1, t.photoAlt)
            .max(PHOTO_LIMITS.alt, t.photoAlt),
          url: z.string(),
          width: z.number(),
          height: z.number(),
        }),
      ),
    })
    .refine(
      (v) =>
        v.compareAtPrice === null ||
        v.price === null ||
        v.compareAtPrice > v.price,
      { path: ["compareAtPrice"], message: t.compareAt },
    )
    .refine((v) => v.modelSize === "" || v.sizes.includes(v.modelSize), {
      path: ["modelSize"],
      message: t.modelSize,
    })
    .refine((v) => v.modelSize !== "" || v.modelHeight === "", {
      path: ["modelSize"],
      message: t.modelSize,
    })
    .refine((v) => v.modelSize === "" || isModelHeight(v.modelHeight), {
      path: ["modelHeight"],
      message: t.modelHeight,
    })
    .refine((v) => photosFit(v), {
      path: ["photos"],
      message: t.photos,
    });
