import {
  CheckboxField,
  SelectField,
  TextareaField,
  TextField,
} from "@/components/shared/form";
import { fill } from "@/lib/text/fill";
import type { CategoryFieldsProps } from "@/types/components/pages/admin-category-editor";

// New: group and size set; "full" rows: web address and menu; every row: text and SEO (L3).
export function CategoryFields({
  category,
  groups,
  sizeSets,
  t,
}: CategoryFieldsProps) {
  const f = t.categoryEditor.fields;
  const full = !category || category.scope === "full";
  const audience = category?.id.split("/")[0] ?? "…";
  return (
    <div className="flex flex-col gap-5">
      {category ? null : (
        <>
          <SelectField
            name="parentId"
            label={f.group}
            placeholder={f.group}
            hint={f.groupHint}
            options={groups}
            required
          />
          <SelectField
            name="sizeSet"
            label={f.sizeSet}
            placeholder={f.sizeSet}
            hint={f.sizeSetHint}
            options={sizeSets.map((s) => ({ value: s, label: s }))}
            required
          />
        </>
      )}
      <TextField name="name" label={f.name} required />
      {full ? (
        <TextField
          name="slug"
          label={f.slug}
          hint={fill(f.slugHint, { audience })}
          required
        />
      ) : null}
      <TextareaField
        name="description"
        label={f.description}
        hint={f.descriptionHint}
      />
      <TextField name="seoTitle" label={f.seoTitle} hint={f.seoTitleHint} />
      <TextareaField
        name="seoDescription"
        label={f.seoDescription}
        hint={f.seoDescriptionHint}
      />
      {category?.sizeSet ? (
        <p className="text-sm text-fg-muted">
          {fill(f.sizeSetLocked, { sizeSet: category.sizeSet })}
        </p>
      ) : null}
      {category && full ? <CheckboxField name="shown" label={f.shown} /> : null}
    </div>
  );
}
