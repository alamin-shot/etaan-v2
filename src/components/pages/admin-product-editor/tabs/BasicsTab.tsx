import {
  SelectField,
  TextareaField,
  TextField,
} from "@/components/shared/form";
import { Card } from "@/components/ui/card";
import { PRODUCT_LIMITS } from "@/constants/admin/products";
import { PRODUCT_STATUSES } from "@/constants/catalog/product-status";
import { fill } from "@/lib/text/fill";
import type { BasicsTabProps } from "@/types/components/pages/admin-product-editor";

// Name, address, text, where it lives and its status (plan 17 §1).
export function BasicsTab({ options, choices, t }: BasicsTabProps) {
  const f = t.productEditor.fields;
  const none = { value: "", label: f.none };
  return (
    <Card variant="outlined" className="grid gap-5 md:grid-cols-2">
      <TextField
        name="name"
        label={f.name}
        maxLength={PRODUCT_LIMITS.name}
        required
      />
      <TextField
        name="slug"
        label={f.slug}
        hint={fill(f.slugHint, { slug: choices.slug || "…" })}
        autoComplete="off"
        required
      />
      <TextareaField
        name="description"
        label={f.description}
        rows={6}
        maxLength={PRODUCT_LIMITS.description}
        showCounter
        required
        className="md:col-span-2"
      />
      <SelectField
        name="categoryId"
        label={f.category}
        placeholder={f.category}
        options={options.editorCategories}
        required
      />
      {choices.isJuniors ? (
        <SelectField
          name="ageGroup"
          label={f.ageGroup}
          placeholder={f.none}
          options={[none, ...options.ageGroups]}
          nullable
        />
      ) : null}
      <SelectField
        name="productType"
        label={f.type}
        placeholder={f.type}
        options={options.types}
        required
      />
      <SelectField
        name="fit"
        label={f.fit}
        placeholder={f.none}
        options={[none, ...options.fits]}
        nullable
      />
      <SelectField
        name="season"
        label={f.season}
        placeholder={f.none}
        options={[none, ...options.seasons]}
        nullable
      />
      <SelectField
        name="status"
        label={f.status}
        placeholder={f.status}
        options={PRODUCT_STATUSES.map((value) => ({
          value,
          label: t.productStatus[value],
        }))}
      />
    </Card>
  );
}
