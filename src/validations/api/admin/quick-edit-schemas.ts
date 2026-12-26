import { z } from "zod";

import { PRODUCT_STATUSES } from "@/constants/catalog/product-status";

// PATCH /admin/products/{id}/quick: what staff change in the list itself.
export const quickEditSchema = z.object({
  version: z.int().positive(),
  price: z.int().positive().multipleOf(100),
  compareAtPrice: z.int().positive().multipleOf(100).nullable(),
  status: z.enum(PRODUCT_STATUSES),
  categoryId: z.string().regex(/^[a-z0-9_/-]{1,80}$/),
});
export const quickEditResultSchema = z.object({
  id: z.string().min(1).max(120),
  slug: z.string(),
  version: z.int().positive(),
});
