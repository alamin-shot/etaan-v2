"use client";

import { useDialogForm } from "@/hooks/admin/common/use-dialog-form";
import { loadAdjustFormSchema } from "@/lib/admin/form-loaders/purchasing";
import { toStockAdjust } from "@/lib/admin/purchasing/to-stock-adjust";
import type { AdjustStockProps } from "@/types/components/pages/admin-stock-tools";
import type { AdjustFormValues } from "@/types/forms/admin-stock-adjust";

const EMPTY: AdjustFormValues = {
  reason: "",
  direction: "remove",
  note: "",
  lines: [],
};

// "Add or remove stock": sent with the number staff saw, so an order in between is noticed.
export const useStockAdjust = ({ t, ui }: AdjustStockProps) =>
  useDialogForm({
    values: EMPTY,
    loadSchema: loadAdjustFormSchema,
    messages: t.errors,
    problems: t.problems,
    save: async (values, key) => {
      const { adjustStock } = await import("@/services/admin/stock-adjust");
      return adjustStock(toStockAdjust(values), key);
    },
    ui,
  });
