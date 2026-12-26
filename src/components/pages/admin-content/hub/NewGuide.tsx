"use client";

import { DialogForm } from "@/components/shared/admin/editor/DialogForm";
import { SelectField, TextField } from "@/components/shared/form";
import { CONTENT_LIMITS } from "@/constants/admin/content";
import { useNewGuide } from "@/hooks/admin/content/use-new-guide";
import type { NewGuideProps } from "@/types/components/pages/admin-content-hub";

// Name, the guide to copy, and which sizes the new one has.
export function NewGuide(props: NewGuideProps) {
  const state = useNewGuide(props);
  const { guides, sizeSets, ui } = props;
  const t = props.t.guides;
  return (
    <DialogForm
      state={state}
      label={t.add}
      title={t.addTitle}
      submit={t.create}
      ui={ui}
    >
      <TextField
        name="title"
        label={t.name}
        autoComplete="off"
        maxLength={CONTENT_LIMITS.pageTitle}
        required
      />
      <SelectField
        name="copyOf"
        label={t.copyOf}
        hint={t.copyHint}
        placeholder={t.copyOf}
        options={guides}
      />
      {sizeSets.length ? (
        <SelectField
          name="sizeSet"
          label={t.sizeSet}
          hint={t.sizeSetHint}
          placeholder={t.sameSizes}
          options={[{ value: "", label: t.sameSizes }, ...sizeSets]}
        />
      ) : null}
    </DialogForm>
  );
}
