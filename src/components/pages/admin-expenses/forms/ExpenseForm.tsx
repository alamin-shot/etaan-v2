"use client";

import { DialogForm } from "@/components/shared/admin/editor/DialogForm";
import { ExpenseFields } from "@/components/shared/admin/expenses";
import { DateField } from "@/components/shared/form";
import { useExpenseForm } from "@/hooks/admin/office/use-expense-form";
import { choiceName } from "@/lib/admin/lists/choice-name";
import { fill } from "@/lib/text/fill";
import type { ExpenseFormProps } from "@/types/components/pages/admin-expenses";

// Add or change one expense.
export function ExpenseForm(props: ExpenseFormProps) {
  const state = useExpenseForm(props);
  const { expense, calendar, kinds, t, ui } = props;
  const name = expense && choiceName(kinds, expense.category);
  return (
    <DialogForm
      state={state}
      label={expense ? t.edit : t.add}
      labelNamed={name ? fill(t.editNamed, { name }) : undefined}
      variant={expense ? "outline" : "primary"}
      title={expense ? t.edit : t.add}
      submit={t.save}
      again={!expense}
      ui={ui}
    >
      <ExpenseFields kinds={kinds} chosen={expense?.category} t={t}>
        <DateField
          name="date"
          label={t.date}
          placeholder={t.anyDate}
          labels={calendar}
        />
      </ExpenseFields>
    </DialogForm>
  );
}
