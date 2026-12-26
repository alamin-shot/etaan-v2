"use client";

import { DialogForm } from "@/components/shared/admin/editor/DialogForm";
import { SelectField } from "@/components/shared/form";
import { CHECKOUT_STAFF_RESULTS } from "@/constants/admin/delivery";
import { useUnfinishedResult } from "@/hooks/admin/delivery/use-unfinished-result";
import { fill } from "@/lib/text/fill";
import type { UnfinishedResultProps } from "@/types/components/pages/admin-delivery";

// No answer, or not interested.
export function UnfinishedResult(props: UnfinishedResultProps) {
  const state = useUnfinishedResult(props);
  const { row, t, ui } = props;
  const u = t.unfinished;
  return (
    <DialogForm
      state={state}
      label={u.save}
      labelNamed={fill(u.saveNamed, { name: row.address.name })}
      title={u.save}
      submit={u.save}
      ui={ui}
    >
      <SelectField
        name="result"
        label={u.title}
        placeholder={u.choose}
        options={CHECKOUT_STAFF_RESULTS.map((value) => ({
          value,
          label: u.results[value],
        }))}
      />
    </DialogForm>
  );
}
