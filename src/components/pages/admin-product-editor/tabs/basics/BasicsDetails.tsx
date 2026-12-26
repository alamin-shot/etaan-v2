import { FieldCard } from "@/components/shared/admin/editor";
import {
  SelectField,
  TextareaField,
  TextField,
} from "@/components/shared/form";
import type { BasicsDetailsProps } from "@/types/components/pages/admin-product-basics";

// The lines behind "Details" and "Care" on the product page, and what the model wears (plan 24 G).
export function BasicsDetails({ choices, none, t }: BasicsDetailsProps) {
  const f = t.fields;
  return (
    <FieldCard title={t.details}>
      <div className="grid gap-5 md:grid-cols-2">
        <TextareaField
          name="details"
          label={f.details}
          hint={f.detailsHint}
          rows={5}
        />
        <TextareaField name="care" label={f.care} hint={f.careHint} rows={5} />
        <SelectField
          name="modelSize"
          label={f.modelSize}
          hint={f.modelHint}
          placeholder={f.none}
          options={[
            none,
            ...choices.chosenSizes.map((size) => ({
              value: size,
              label: size,
            })),
          ]}
        />
        <TextField
          name="modelHeight"
          label={f.modelHeight}
          inputMode="numeric"
          autoComplete="off"
          maxLength={3}
        />
      </div>
    </FieldCard>
  );
}
