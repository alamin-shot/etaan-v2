"use client";

import { Form, FormAlert, PasswordField } from "@/components/shared/form";
import { Button } from "@/components/ui/button";
import { usePasswordForm } from "@/hooks/admin/office/use-password-form";
import type { PasswordFormProps } from "@/types/components/pages/admin-account";

// The current password first, then the new one.
export function PasswordForm(props: PasswordFormProps) {
  const { form, action, done, onSubmit } = usePasswordForm(props);
  const { ui } = props;
  const p = props.t.password;
  const shared = { showText: p.show, hideText: p.hide, required: true };
  return (
    <Form
      form={form}
      onSubmit={onSubmit}
      className="flex flex-col items-start gap-4 p-5"
    >
      <PasswordField
        name="current"
        label={p.current}
        autoComplete="current-password"
        className="w-full"
        {...shared}
      />
      <PasswordField
        name="password"
        label={p.next}
        autoComplete="new-password"
        className="w-full"
        {...shared}
      />
      {done ? <FormAlert tone="info">{p.done}</FormAlert> : null}
      {action.error ? <FormAlert tone="error">{action.error}</FormAlert> : null}
      <Button
        type="submit"
        size="sm"
        loading={action.pending}
        loadingLabel={ui.editor.saving}
      >
        {p.save}
      </Button>
    </Form>
  );
}
