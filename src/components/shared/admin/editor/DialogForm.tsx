"use client";

import type { FieldValues } from "react-hook-form";

import { FormDialog } from "./FormDialog";
import { OutsideForm } from "./OutsideForm";
import { Button } from "@/components/ui/button";
import type { DialogFormProps } from "@/types/components/shared/admin-dialog";

// A button and the short form it opens (useDialogForm).
export function DialogForm<V extends FieldValues>({
  state,
  label,
  labelNamed,
  variant = "outline",
  title,
  submit,
  inForm = false,
  children,
  ...rest
}: DialogFormProps<V>) {
  const { dialog, action, form, onSubmit, open } = state;
  const content = (
    <FormDialog
      open={dialog.open}
      onClose={dialog.onClose}
      {...{ title, form, onSubmit, action, submit }}
      {...rest}
    >
      {children}
    </FormDialog>
  );
  return (
    <>
      <Button
        type="button"
        size="sm"
        variant={variant}
        onClick={open}
        aria-label={labelNamed}
      >
        {label}
      </Button>
      {inForm ? (
        <OutsideForm open={dialog.open}>{content}</OutsideForm>
      ) : (
        content
      )}
    </>
  );
}
