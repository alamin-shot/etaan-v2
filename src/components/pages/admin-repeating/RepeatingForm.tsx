"use client";

import { DialogForm } from "@/components/shared/admin/editor/DialogForm";
import { ExpenseFields } from "@/components/shared/admin/expenses";
import { CheckboxField, SelectField } from "@/components/shared/form";
import { REPEAT_DAY_MAX } from "@/constants/admin/expenses";
import { useRepeatingForm } from "@/hooks/admin/office/use-repeating-form";
import { choiceName } from "@/lib/admin/lists/choice-name";
import { fill } from "@/lib/text/fill";
import type { RepeatingFormProps } from "@/types/components/pages/admin-repeating";

const DAYS = Array.from({ length: REPEAT_DAY_MAX }, (_, index) => {
  const day = String(index + 1);
  return { value: day, label: day };
});

export function RepeatingForm(props: RepeatingFormProps) {
  const state = useRepeatingForm(props);
  const { expense, kinds, t, words, ui } = props;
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
      <ExpenseFields kinds={kinds} chosen={expense?.category} t={words}>
        <SelectField
          name="day"
          label={t.day}
          hint={t.dayHint}
          placeholder={t.choose}
          options={DAYS}
        />
      </ExpenseFields>
      <CheckboxField name="active" label={t.active} />
    </DialogForm>
  );
}
