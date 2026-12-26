"use client";

import { DialogForm } from "@/components/shared/admin/editor/DialogForm";
import { TextField } from "@/components/shared/form";
import { CONTENT_LIMITS } from "@/constants/admin/content";
import { useNewPage } from "@/hooks/admin/content/use-new-page";
import type { NewPageProps } from "@/types/components/pages/admin-content-hub";

// The title of a new page; its text comes next, in the editor.
export function NewPage(props: NewPageProps) {
  const state = useNewPage(props);
  const t = props.t.own;
  return (
    <DialogForm
      state={state}
      label={t.add}
      title={t.addTitle}
      submit={t.create}
      ui={props.ui}
    >
      <p className="text-sm text-fg-muted">{t.created}</p>
      <TextField
        name="title"
        label={t.name}
        autoComplete="off"
        maxLength={CONTENT_LIMITS.pageTitle}
        required
      />
    </DialogForm>
  );
}
