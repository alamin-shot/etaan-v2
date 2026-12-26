"use client";

import { useFieldArray, useFormContext } from "react-hook-form";

import { PURCHASE_LIMITS } from "@/constants/admin/purchasing";
import type { SkuChoice } from "@/types/components/shared/admin-product";
import type { SkuLine } from "@/types/forms/admin-purchasing";

const toLine = (choice: SkuChoice): SkuLine => {
  const { skuId, name, options, image, stock } = choice;
  return { skuId, name, options, image, stock, qty: "", cost: null };
};

// The colours and sizes of a purchase or a count: each stands in the list once.
export function useSkuLines() {
  const { control, formState } = useFormContext<{ lines: SkuLine[] }>();
  const { fields, append, remove } = useFieldArray({ control, name: "lines" });
  const chosen = fields.map(({ skuId }) => skuId);
  const problem = formState.errors.lines;
  return {
    lines: fields,
    chosen,
    error: problem?.message ?? problem?.root?.message,
    remove,
    add: (choices: SkuChoice[]) =>
      append(
        choices
          .filter(({ skuId }) => !chosen.includes(skuId))
          .slice(0, PURCHASE_LIMITS.lines - fields.length)
          .map(toLine),
        { shouldFocus: false },
      ),
  };
}
