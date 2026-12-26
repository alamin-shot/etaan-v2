import {
  MoneyField,
  SelectField,
  TextareaField,
} from "@/components/shared/form";
import { EXPENSE_NOTE_MAX } from "@/constants/admin/expenses";
import { optionsWith } from "@/lib/admin/lists/options-with";
import type { ExpenseFieldsProps } from "@/types/components/pages/admin-expenses";

// What one expense and a repeating one both ask for.
export function ExpenseFields({
  kinds,
  chosen = "",
  t,
  children,
}: ExpenseFieldsProps) {
  return (
    <>
      <SelectField
        name="category"
        label={t.category}
        placeholder={t.categoryPlaceholder}
        options={optionsWith(kinds, [chosen])}
      />
      {children}
      <MoneyField name="amount" label={t.amount} />
      <TextareaField
        name="note"
        label={t.note}
        hint={t.noteHint}
        rows={2}
        maxLength={EXPENSE_NOTE_MAX}
      />
    </>
  );
}
