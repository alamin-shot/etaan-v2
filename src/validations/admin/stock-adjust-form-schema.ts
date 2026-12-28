import { z } from "zod";

import {
  ADJUST_DIRECTIONS,
  ADJUST_REASONS,
  PURCHASE_LIMITS as MAX,
} from "@/constants/admin/purchasing";
import { adjustSign } from "@/lib/admin/purchasing/adjust-sign";
import { line, whole } from "@/validations/admin/purchasing-form-schemas";
import type { PurchasingErrors } from "@/types/forms/admin-purchasing";

const isReason = (text: string) => ADJUST_REASONS.some((one) => one === text);

export const createAdjustFormSchema = (t: PurchasingErrors) =>
  z
    .object({
      reason: z.string().refine(isReason, t.adjustReason),
      direction: z.enum(ADJUST_DIRECTIONS),
      note: z.string().trim().max(MAX.note, t.tooLong),
      lines: z
        .array(line(whole(1, MAX.pieces, t.qty), z.number().nullable()))
        .min(1, t.lines)
        .max(MAX.lines),
    })
    .superRefine((v, ctx) => {
      if (v.reason === "other" && !v.note)
        ctx.addIssue({ code: "custom", path: ["note"], message: t.adjustNote });
      if (adjustSign(v) > 0) return;
      v.lines.forEach(({ qty, stock }, index) => {
        if (Number(qty) > stock)
          ctx.addIssue({
            code: "custom",
            path: ["lines", index, "qty"],
            message: t.adjustTooMany,
          });
      });
    });
