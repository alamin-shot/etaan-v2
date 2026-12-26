import {
  CheckboxField,
  SelectField,
  TextareaField,
  TextField,
} from "@/components/shared/form";
import { ImageField } from "@/components/shared/admin/media";
import { SeoFields } from "@/components/shared/admin/seo/SeoFields";
import { Card } from "@/components/ui/card";
import { fill } from "@/lib/text/fill";
import type { CategoryFieldsProps } from "@/types/components/pages/admin-category-editor";

// New: group and size set; "full" rows: menu; every row: text and SEO with
// the Google preview (L3, L4).
export function CategoryFields({
  category,
  groups,
  sizeSets,
  seo,
  withImage,
  t,
}: CategoryFieldsProps) {
  const f = t.categoryEditor.fields;
  const full = !category || category.scope === "full";
  return (
    <div className="flex flex-col gap-6">
      <Card variant="outlined" className="flex flex-col gap-5 shadow-sm">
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
        <TextareaField
          name="description"
          label={f.description}
          hint={f.descriptionHint}
        />
        {category?.sizeSet ? (
          <p className="text-sm text-fg-muted">
            {fill(f.sizeSetLocked, { sizeSet: category.sizeSet })}
          </p>
        ) : null}
        {category && full ? (
          <CheckboxField name="shown" label={f.shown} />
        ) : null}
      </Card>
      <Card variant="outlined" className="flex flex-col gap-5 shadow-sm">
        <SeoFields
          siteName={seo.siteName}
          url={seo.url}
          fallbackFields={{ title: "name", description: "description" }}
          labels={{ title: f.seoTitle, description: f.seoDescription }}
          hints={{ title: f.seoTitleHint, description: f.seoDescriptionHint }}
          t={t.seoFields}
        />
        {withImage ? (
          <ImageField name="image" label={f.image} t={t.productEditor.photos} />
        ) : null}
      </Card>
    </div>
  );
}
