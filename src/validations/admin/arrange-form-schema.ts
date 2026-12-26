import { z } from "zod";

import { COLLECTION_LIMITS } from "@/constants/admin/product-tools";
import { pickedProductSchema } from "@/validations/admin/collection-form-schema";
import type { ArrangeText } from "@/types/admin/arrange";

export const createArrangeSchema = (t: ArrangeText["errors"]) =>
  z.object({
    products: z
      .array(pickedProductSchema)
      .max(COLLECTION_LIMITS.items, t.products),
  });
