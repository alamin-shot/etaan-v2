"use client";

import { SizeTable } from "./SizeTable";
import { EditorForm, FieldCard } from "@/components/shared/admin/editor";
import { CheckboxField, TextField } from "@/components/shared/form";
import { CONTENT_LIMITS } from "@/constants/admin/content";
import { useSizeGuideForm } from "@/hooks/admin/content/use-size-guide-form";
import type { SizeGuideFormProps } from "@/types/components/pages/admin-content";

export function SizeGuideForm(props: SizeGuideFormProps) {
  const editor = useSizeGuideForm(props);
  const { saved, categories, canSave, ui } = props;
  const own = props.t.guides;
  const t = props.t.guide;
  return (
    <EditorForm editor={editor} canSave={canSave} ui={ui}>
      <FieldCard title={t.title}>
        <TextField
          name="title"
          label={t.title}
          hideLabel
          maxLength={CONTENT_LIMITS.pageTitle}
          required
        />
      </FieldCard>
      {categories.length ? (
        <FieldCard title={own.categories} description={own.categoriesHint}>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3">
            {categories.map(({ value, label }, index) => (
              <CheckboxField
                key={value}
                name={`categories.${index}.chosen`}
                label={label}
              />
            ))}
          </div>
        </FieldCard>
      ) : null}
      <FieldCard title={t.measurements}>
        {saved.measurements.map(({ point }, index) => (
          <div key={point} className="grid gap-5 md:grid-cols-[14rem_1fr]">
            <TextField
              name={`measurements.${index}.label`}
              label={t.label}
              maxLength={CONTENT_LIMITS.label}
              required
            />
            <TextField
              name={`measurements.${index}.howTo`}
              label={t.howTo}
              maxLength={CONTENT_LIMITS.description}
              required
            />
          </div>
        ))}
      </FieldCard>
      <FieldCard title={t.sizes}>
        <SizeTable guide={saved} t={t} />
      </FieldCard>
    </EditorForm>
  );
}
