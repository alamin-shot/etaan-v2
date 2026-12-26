import { z } from "zod";

import {
  REFUND_METHODS,
  RETURN_KINDS,
  RETURN_LIMITS,
} from "@/constants/admin/returns";
import { toBdPhone } from "@/lib/auth/to-bd-phone";
import type { RefundFormRules, ReturnErrors } from "@/types/forms/admin-return";

// The new case: every line is in the form, only the ticked ones count.
export const createReturnFormSchema = (t: ReturnErrors) =>
  z
    .object({
      kind: z.enum(RETURN_KINDS),
      note: z.string().trim().max(RETURN_LIMITS.note, t.note),
      lines: z.array(
        z.object({
          lineId: z.string(),
          picked: z.boolean(),
          qty: z.string(),
          reason: z.string(),
          newSkuId: z.string(),
        }),
      ),
    })
    .superRefine(({ kind, lines }, ctx) => {
      const issue = (path: (string | number)[], message: string) =>
        ctx.addIssue({ code: "custom", path, message });
      if (!lines.some((line) => line.picked)) issue(["note"], t.pick);
      lines.forEach((line, index) => {
        if (!line.picked) return;
        if (!line.reason) issue(["lines", index, "reason"], t.reason);
        if (kind === "exchange" && !line.newSkuId)
          issue(["lines", index, "newSkuId"], t.newItem);
      });
    });

// A refund record: whole Taka up to what may still be paid back.
export const createRefundFormSchema = ({ max, t }: RefundFormRules) =>
  z
    .object({
      amount: z
        .number()
        .nullable()
        .refine((v) => v !== null && v > 0 && v <= max, t.amount),
      method: z
        .enum([...REFUND_METHODS, ""])
        .refine((value): boolean => value !== "", t.method),
      number: z.string().trim(),
    })
    .refine(
      ({ method, number }) =>
        method === "cash" || method === "" || toBdPhone(number) !== null,
      { path: ["number"], message: t.number },
    );
