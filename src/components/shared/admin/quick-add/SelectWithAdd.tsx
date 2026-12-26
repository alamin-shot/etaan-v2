"use client";

import { QuickAdd } from "./QuickAdd";
import { SelectField } from "@/components/shared/form";
import { useAddedOption } from "@/hooks/form/use-added-option";
import type { SelectWithAddProps } from "@/types/admin/quick-add";

// A select of the surrounding <Form>, with "New …" under it for people who may add one.
export function SelectWithAdd({ add, options, ...select }: SelectWithAddProps) {
  const added = useAddedOption(select.name, options);
  return (
    <div className="flex flex-col gap-1">
      <SelectField {...select} options={added.options} />
      {add ? (
        <div>
          <QuickAdd setup={add} onAdded={added.choose} />
        </div>
      ) : null}
    </div>
  );
}
