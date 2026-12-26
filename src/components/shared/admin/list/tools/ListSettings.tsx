"use client";

import { DialogForm } from "@/components/shared/admin/editor/DialogForm";
import { CheckboxField, SelectField } from "@/components/shared/form";
import { LIST_SIZES } from "@/constants/admin/list-tools";
import { useListSettings } from "@/hooks/admin/common/use-list-settings";
import type { ListSettingsProps } from "@/types/components/shared/admin-items";

// "Columns": which ones show, and rows per page. Remembered in this browser.
export function ListSettings(props: ListSettingsProps) {
  const state = useListSettings(props);
  const { columns, t, ui } = props;
  return (
    <DialogForm
      state={state}
      label={t.settings}
      variant="ghost"
      title={t.title}
      submit={t.save}
      ui={ui}
    >
      <fieldset className="flex flex-col gap-1">
        <legend className="pb-2 text-sm font-semibold">{t.columns}</legend>
        {columns.map(({ id, label }, index) => (
          <CheckboxField
            key={id}
            name={`columns.${index}.shown`}
            label={label}
          />
        ))}
      </fieldset>
      <SelectField
        name="size"
        label={t.size}
        placeholder={t.size}
        options={LIST_SIZES.map((size) => ({
          value: String(size),
          label: String(size),
        }))}
      />
    </DialogForm>
  );
}
