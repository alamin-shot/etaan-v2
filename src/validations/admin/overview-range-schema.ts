import { z } from "zod";

import type { AdminOverviewText } from "@/types/components/shared/admin";

// The custom range on the overview (plan 16 §2): both dates, end on or after start.
export const createOverviewRangeSchema = (t: AdminOverviewText) =>
  z
    .object({
      from: z.iso.date(t.rangeInvalid),
      to: z.iso.date(t.rangeInvalid),
    })
    .refine((range) => range.from <= range.to, {
      path: ["to"],
      message: t.rangeInvalid,
    });
