"use client";

import { FormDialog } from "@/components/shared/admin/editor";
import { TextField } from "@/components/shared/form";
import { Button } from "@/components/ui/button";
import { RETURN_LIMITS } from "@/constants/admin/returns";
import { useTextStep } from "@/hooks/admin/returns/use-text-step";
import type { TextStepProps } from "@/types/components/pages/admin-return";

// A button whose dialog asks for one line of text.
export function TextStep(props: TextStepProps) {
  const { label, title, field, variant = "outline", danger, ui } = props;
  const { dialog, form, action, onSubmit } = useTextStep(props);
  return (
    <>
      <Button size="sm" variant={variant} onClick={dialog.onOpen}>
        {label}
      </Button>
      <FormDialog
        open={dialog.open}
        onClose={dialog.onClose}
        title={title}
        form={form}
        onSubmit={onSubmit}
        action={action}
        submit={label}
        danger={danger}
        ui={ui}
      >
        <TextField
          name="text"
          label={field}
          autoComplete="off"
          maxLength={RETURN_LIMITS.text}
        />
      </FormDialog>
    </>
  );
}
