"use client";

import { useDialogForm } from "@/hooks/admin/common/use-dialog-form";
import { useOpenFromAddress } from "@/hooks/admin/common/use-open-from-address";
import { loadExpenseFormSchema } from "@/lib/admin/form-loaders/office";
import { todayInDhaka } from "@/lib/date/iso-date";
import type { ExpenseFormProps } from "@/types/components/pages/admin-expenses";
import type { ExpenseFormValues } from "@/types/forms/admin-office";

const service = () => import("@/services/admin/expenses");

export function useExpenseForm({ expense, t, ui }: ExpenseFormProps) {
  const values: ExpenseFormValues = {
    category: expense?.category ?? "",
    date: expense?.date ?? todayInDhaka(),
    amount: expense?.amount.amount ?? null,
    note: expense?.note ?? "",
  };
  const state = useDialogForm({
    loadSchema: loadExpenseFormSchema,
    messages: t.errors,
    values,
    problems: {},
    ui,
    save: async ({ category, date, amount, note }, key) => {
      const { addExpense, updateExpense } = await service();
      const body = {
        category,
        date,
        amount: amount ?? 0,
        note,
      };
      return expense
        ? updateExpense(expense.id, { ...body, version: expense.version })
        : addExpense(body, key);
    },
  });
  useOpenFromAddress(state.open, !expense);
  return state;
}
