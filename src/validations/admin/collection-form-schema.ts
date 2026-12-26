import { z } from "zod";

import { COLLECTION_LIMITS as MAX } from "@/constants/admin/product-tools";
import type { Messages } from "@/types/i18n/messages";

/** One chosen product: its id, and what the row shows. */
export const pickedProductSchema = z.object({
  productId: z.string(),
  name: z.string(),
  price: z.number(),
  image: z.string().nullable(),
});

export const createCollectionFormSchema = (
  t: Messages["adminProductTools"]["collections"]["errors"],
) =>
  z.object({
    name: z.string().trim().min(1, t.name).max(MAX.name, t.name),
    active: z.boolean(),
    products: z
      .array(pickedProductSchema)
      .min(1, t.items)
      .max(MAX.items, t.items),
  });
