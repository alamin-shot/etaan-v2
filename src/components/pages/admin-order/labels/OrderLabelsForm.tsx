"use client";

import { DialogForm } from "@/components/shared/admin/editor/DialogForm";
import { CheckboxField, SelectField } from "@/components/shared/form";
import { useOrderLabels } from "@/hooks/admin/order-desk/use-order-labels";
import type { OrderLabelsFormProps } from "@/types/components/pages/admin-order-panels";

export function OrderLabelsForm(props: OrderLabelsFormProps) {
  const state = useOrderLabels(props);
  const { staff, tags, t, ui } = props;
  return (
    <DialogForm
      state={state}
      label={t.labels.edit}
      title={t.labels.title}
      submit={t.labels.save}
      ui={ui}
    >
      <fieldset>
        <legend className="text-sm font-medium">{t.tag.label}</legend>
        {tags.map(({ value, label }) => (
          <CheckboxField key={value} name={`tags.${value}`} label={label} />
        ))}
      </fieldset>
      <SelectField
        name="assigneeId"
        label={t.labels.assignee}
        placeholder={t.labels.nobody}
        options={[{ value: "", label: t.labels.nobody }, ...staff]}
      />
    </DialogForm>
  );
}
