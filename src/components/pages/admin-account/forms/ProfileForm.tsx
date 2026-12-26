"use client";

import { Form, FormAlert, TextField } from "@/components/shared/form";
import { Button } from "@/components/ui/button";
import { STAFF_LIMITS } from "@/constants/admin/staff";
import { useProfileForm } from "@/hooks/admin/office/use-profile-form";
import type { ProfileFormProps } from "@/types/components/pages/admin-account";

// The name other staff see.
export function ProfileForm(props: ProfileFormProps) {
  const { form, action, onSubmit } = useProfileForm(props);
  const { t, ui } = props;
  return (
    <Form
      form={form}
      onSubmit={onSubmit}
      className="flex flex-col items-start gap-4"
    >
      <TextField
        name="name"
        label={t.profile.name}
        hint={t.profile.nameHint}
        autoComplete="name"
        maxLength={STAFF_LIMITS.name}
        className="w-full"
        required
      />
      {action.error ? <FormAlert tone="error">{action.error}</FormAlert> : null}
      <Button
        type="submit"
        size="sm"
        disabled={!form.formState.isDirty}
        loading={action.pending}
        loadingLabel={ui.editor.saving}
      >
        {ui.editor.save}
      </Button>
    </Form>
  );
}
