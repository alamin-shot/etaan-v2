"use client";

import { Form, FormAlert, TextField } from "@/components/shared/form";
import { Button } from "@/components/ui/button";
import type { NameFormProps } from "@/types/components/pages/account";

// The inline name form (D-247): first and last name, "Save" and "Cancel".
export function NameForm({ t, edit }: NameFormProps) {
  const { isSubmitting, errors } = edit.form.formState;
  return (
    <Form
      form={edit.form}
      onSubmit={edit.onSave}
      className="flex flex-col gap-4"
    >
      <TextField
        name="firstName"
        label={t.firstName}
        autoComplete="given-name"
      />
      <TextField
        name="lastName"
        label={t.lastName}
        autoComplete="family-name"
      />
      {errors.root?.message && (
        <FormAlert tone="error">{errors.root.message}</FormAlert>
      )}
      <div className="flex flex-wrap gap-2">
        <Button type="submit" loading={isSubmitting} loadingLabel={t.saving}>
          {t.save}
        </Button>
        <Button variant="ghost" onClick={edit.cancel}>
          {t.cancel}
        </Button>
      </div>
    </Form>
  );
}
