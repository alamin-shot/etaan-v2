"use client";

import type { FieldValues } from "react-hook-form";

import { SaveNextButton } from "./SaveNextButton";
import { Form, FormAlert } from "@/components/shared/form";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { useOnceOpen } from "@/hooks/common/use-once-open";
import type { FormDialogProps } from "@/types/components/shared/admin-editor";

// A short form in a dialog: fields, the problem if there is one, one button.
export function FormDialog<V extends FieldValues>({
  open,
  onClose,
  title,
  form,
  onSubmit,
  action,
  submit,
  danger = false,
  again = false,
  ui,
  children,
}: FormDialogProps<V>) {
  if (!useOnceOpen(open)) return null;
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      closeLabel={ui.confirm.cancel}
    >
      <Form form={form} onSubmit={onSubmit} className="flex flex-col gap-4">
        {children}
        {action.error ? (
          <FormAlert tone="error">{action.error}</FormAlert>
        ) : null}
        <Button
          type="submit"
          variant={danger ? "danger" : "primary"}
          loading={action.pending}
          loadingLabel={ui.editor.saving}
        >
          {submit}
        </Button>
        {again ? (
          <SaveNextButton disabled={action.pending}>
            {ui.editor.saveNext}
          </SaveNextButton>
        ) : null}
      </Form>
    </Modal>
  );
}
