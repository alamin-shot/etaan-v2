import { z } from "zod";

import { COLLECTION_LIMITS } from "@/constants/admin/product-tools";
import { collectionSchema } from "@/validations/api/admin/collection-schemas";

/** "men/shirts" */
export const categoryPathSchema = z
  .string()
  .regex(/^[a-z0-9-]+(?:\/[a-z0-9-]+)*$/)
  .max(120);

// The products put in front of a category (BACKEND-ADMIN §27), in order.
export const arrangeSchema = z.object({
  category: z.object({ id: categoryPathSchema, name: z.string() }),
  version: z.int().positive(),
  products: collectionSchema.shape.products,
});

export const arrangeWriteSchema = z.object({
  category: categoryPathSchema,
  version: z.int().positive(),
  productIds: z.array(z.string().min(1).max(120)).max(COLLECTION_LIMITS.items),
});
