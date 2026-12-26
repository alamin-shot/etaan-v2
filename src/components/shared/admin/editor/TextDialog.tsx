"use client";

import { DialogForm } from "./DialogForm";
import { TextareaField } from "@/components/shared/form";
import { useTextDialog } from "@/hooks/admin/common/use-text-dialog";
import type { TextDialogProps } from "@/types/components/shared/admin-dialog";

// A step that needs a few words first: why, or what happened.
export function TextDialog(props: TextDialogProps) {
  const state = useTextDialog(props);
  const { intro, field, max, ...dialog } = props;
  return (
    <DialogForm {...dialog} state={state}>
      {intro ? <p className="text-sm">{intro}</p> : null}
      <TextareaField name="text" label={field} rows={3} maxLength={max} />
    </DialogForm>
  );
}
