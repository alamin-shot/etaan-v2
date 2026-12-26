"use client";

import { useDialogForm } from "@/hooks/admin/common/use-dialog-form";
import { loadRepeatingFormSchema } from "@/lib/admin/form-loaders/office";
import type { RepeatingFormProps } from "@/types/components/pages/admin-repeating";
import type { RepeatingFormValues } from "@/types/forms/admin-office";

const service = () => import("@/services/admin/repeating-expenses");

// Adds or changes an expense that comes back every month.
export function useRepeatingForm({ expense, t, ui }: RepeatingFormProps) {
  const values: RepeatingFormValues = {
    category: expense?.category ?? "",
    amount: expense?.amount.amount ?? null,
    note: expense?.note ?? "",
    day: String(expense?.day ?? 1),
    active: expense?.active ?? true,
  };
  return useDialogForm({
    loadSchema: loadRepeatingFormSchema,
    messages: t.errors,
    values,
    problems: {},
    ui,
    save: async ({ amount, day, ...rest }, key) => {
      const { addRepeating, updateRepeating } = await service();
      const body = { ...rest, amount: amount ?? 0, day: Number(day) };
      return expense
        ? updateRepeating(expense.id, { ...body, version: expense.version })
        : addRepeating(body, key);
    },
  });
}
