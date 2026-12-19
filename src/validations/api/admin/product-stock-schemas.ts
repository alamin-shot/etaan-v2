import { z } from "zod";

import { STOCK_LIMITS } from "@/constants/admin/products";

const code = z.string().min(1).max(80);
const qty = z.int().min(0).max(STOCK_LIMITS.max);

// One SKU's stock as the editor shows it (L2, D-267).
export const stockLineSchema = z.object({
  colour: code,
  size: z.string().min(1).max(20),
  qty: z.int().min(0),
});

// PATCH /admin/products/{id}/stock (inventory.edit): only the changed cells, each with the number
// the editor loaded. Any `from` that is no longer true → 409 STOCK_CHANGED, nothing saved.
export const stockUpdateSchema = z.object({
  changes: z
    .array(
      stockLineSchema
        .omit({ qty: true })
        .extend({ from: z.int().min(0), to: qty }),
    )
    .min(1)
    .max(STOCK_LIMITS.changesMax)
    .refine(
      (list) =>
        new Set(list.map((c) => `${c.colour}|${c.size}`)).size === list.length,
    ),
});

export const stockResultSchema = z.object({ stock: z.array(stockLineSchema) });
