import {
  SelectField,
  TextareaField,
  TextField,
} from "@/components/shared/form";
import { FieldCard } from "@/components/shared/admin/editor";
import { PRODUCT_LIMITS } from "@/constants/admin/products";
import type { BasicsPartProps } from "@/types/components/pages/admin-product-basics";

// What the product is: name, description, type, fit and season.
export function BasicsText({ options, none, t }: BasicsPartProps) {
  const f = t.productEditor.fields;
  return (
    <FieldCard title={t.productEditor.guide.cards.about}>
      <div className="grid gap-5 md:grid-cols-6">
        <TextField
          name="name"
          label={f.name}
          maxLength={PRODUCT_LIMITS.name}
          required
          className="md:col-span-6"
        />
        <TextareaField
          name="description"
          label={f.description}
          rows={6}
          maxLength={PRODUCT_LIMITS.description}
          showCounter
          required
          className="md:col-span-6"
        />
        <SelectField
          name="productType"
          label={f.type}
          placeholder={f.type}
          options={options.types}
          required
          className="md:col-span-2"
        />
        <SelectField
          name="fit"
          label={f.fit}
          placeholder={f.none}
          options={[none, ...options.fits]}
          nullable
          className="md:col-span-2"
        />
        <SelectField
          name="season"
          label={f.season}
          placeholder={f.none}
          options={[none, ...options.seasons]}
          nullable
          className="md:col-span-2"
        />
      </div>
    </FieldCard>
  );
}
