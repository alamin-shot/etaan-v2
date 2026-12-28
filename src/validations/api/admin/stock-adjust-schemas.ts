import { z } from "zod";

import {
  ADJUST_REASONS,
  PURCHASE_LIMITS as MAX,
} from "@/constants/admin/purchasing";

const count = z.int().nonnegative().max(100_000);

// POST /admin/stock/adjust (plan 27): all lines or none; `expected` is what the page showed.
export const stockAdjustSchema = z
  .object({
    lines: z
      .array(
        z
          .object({
            skuId: z.string().min(1).max(120),
            expected: count,
            change: z.int().min(-MAX.pieces).max(MAX.pieces),
          })
          .refine((v) => v.change !== 0 && v.expected + v.change >= 0, {
            path: ["change"],
          }),
      )
      .min(1)
      .max(MAX.lines),
    reason: z.enum(ADJUST_REASONS),
    note: z.string().trim().max(MAX.note),
  })
  .refine(({ reason, note }) => reason !== "other" || note !== "", {
    path: ["note"],
  });

export const stockAdjustResultSchema = z.object({ changed: count }).optional();
