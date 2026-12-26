import type { z } from "zod";

import type {
  createProductChangeSchema,
  createQuickEditSchema,
} from "@/validations/admin/product-change-form-schemas";

export type ProductChangeValues = z.infer<
  ReturnType<typeof createProductChangeSchema>
>;
export type QuickEditValues = z.infer<ReturnType<typeof createQuickEditSchema>>;
