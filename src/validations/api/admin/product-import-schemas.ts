import { z } from "zod";

import { IMPORT_LIMITS } from "@/constants/admin/product-tools";
import { productFieldsSchema } from "@/validations/api/admin/product-editor-schemas";

const line = z.int().positive();

// One product of the file; the backend gives it an address and makes it a draft.
export const productImportRowSchema = productFieldsSchema
  .pick({
    name: true,
    description: true,
    categoryId: true,
    ageGroup: true,
    productType: true,
    fit: true,
    season: true,
    colours: true,
    sizes: true,
    price: true,
    compareAtPrice: true,
  })
  .extend({ line })
  .refine((p) => p.compareAtPrice === null || p.compareAtPrice > p.price, {
    path: ["compareAtPrice"],
  });

// POST /admin/products/import (BACKEND-ADMIN §17): good lines are saved, the others come back.
export const productImportSchema = z.object({
  rows: z.array(productImportRowSchema).min(1).max(IMPORT_LIMITS.rows),
});

export const productImportResultSchema = z.object({
  created: z.array(z.object({ line, id: z.string(), name: z.string() })),
  refused: z.array(z.object({ line, code: z.string() })),
});
