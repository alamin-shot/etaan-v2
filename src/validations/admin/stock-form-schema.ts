import { z } from "zod";

import type { StockEditText } from "@/types/components/pages/admin-stock";

// The quick stock editor: whole numbers up to 9,999, typed as text.
export const createStockFormSchema = (t: StockEditText["errors"]) =>
  z.object({
    stock: z.array(
      z.object({
        colour: z.string(),
        size: z.string(),
        qty: z.string().regex(/^\d{1,4}$/, t.stock),
      }),
    ),
  });
