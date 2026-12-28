import type { z } from "zod";

import type { createAdjustFormSchema } from "@/validations/admin/stock-adjust-form-schema";
import type { stockAdjustSchema } from "@/validations/api/admin/stock-adjust-schemas";

export type AdjustFormValues = z.infer<
  ReturnType<typeof createAdjustFormSchema>
>;
export type StockAdjust = z.infer<typeof stockAdjustSchema>;
