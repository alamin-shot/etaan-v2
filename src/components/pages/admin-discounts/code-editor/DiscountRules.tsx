import { FieldCard } from "@/components/shared/admin/editor";
import { CheckboxField, MoneyField, TextField } from "@/components/shared/form";
import type { DiscountFieldsProps } from "@/types/components/pages/admin-discount";

// Smallest order, how often, and whether sale items count.
export function DiscountRules({ t }: DiscountFieldsProps) {
  const f = t.fields;
  return (
    <FieldCard title={t.sections.rules}>
      <div className="grid gap-5 sm:grid-cols-3">
        <MoneyField name="minSpend" label={f.minSpend} hint={f.minSpendHint} />
        <TextField
          name="usageLimit"
          label={f.usageLimit}
          hint={f.limitHint}
          inputMode="numeric"
          autoComplete="off"
        />
        <TextField
          name="perPhoneLimit"
          label={f.perPhoneLimit}
          hint={f.limitHint}
          inputMode="numeric"
          autoComplete="off"
        />
      </div>
      <CheckboxField name="excludeSaleItems" label={f.excludeSaleItems} />
    </FieldCard>
  );
}
