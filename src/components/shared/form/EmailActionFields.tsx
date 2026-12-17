"use client";

import { Form } from "./Form";
import { FormAlert } from "./FormAlert";
import { TextField } from "./TextField";
import { Button } from "@/components/ui/button";
import type { EmailActionFieldsProps } from "@/types/components/shared/form";

// "Enter your email" form that always gets the same answer (forgot password, resend confirmation).
export function EmailActionFields({
  form,
  onSubmit,
  done,
  emailLabel,
  submitLabel,
  busyLabel,
  doneText,
}: EmailActionFieldsProps) {
  const { isSubmitting, errors } = form.formState;
  return (
    <Form form={form} onSubmit={onSubmit} className="flex flex-col gap-4">
      <TextField
        name="email"
        type="email"
        autoComplete="email"
        label={emailLabel}
      />
      {errors.root?.message && (
        <FormAlert tone="error">{errors.root.message}</FormAlert>
      )}
      {done && <FormAlert tone="info">{doneText}</FormAlert>}
      <Button
        type="submit"
        fullWidth
        loading={isSubmitting}
        loadingLabel={busyLabel}
      >
        {submitLabel}
      </Button>
    </Form>
  );
}
