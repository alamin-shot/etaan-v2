"use client";

import { Form, FormAlert, PasswordField } from "@/components/shared/form";
import { Button } from "@/components/ui/button";
import { useAcceptInvite } from "@/hooks/admin/staff/use-accept-invite";
import type { AcceptInviteFormProps } from "@/types/components/pages/admin-staff";

// One password field with show/hide; afterwards the way to the sign-in page.
export function AcceptInviteForm(props: AcceptInviteFormProps) {
  const { form, done, onSubmit } = useAcceptInvite(props);
  const t = props.t.accept;
  if (done) {
    return (
      <div className="flex flex-col gap-5">
        <FormAlert tone="info">{t.done}</FormAlert>
        <Button href="/admin/login" fullWidth>
          {t.signIn}
        </Button>
      </div>
    );
  }
  const { errors, isSubmitting } = form.formState;
  return (
    <Form form={form} onSubmit={onSubmit} className="flex flex-col gap-5">
      <p className="text-fg-muted">{t.intro}</p>
      <PasswordField
        name="password"
        label={t.password}
        hint={t.hint}
        autoComplete="new-password"
        showText={t.show}
        hideText={t.hide}
        required
      />
      {errors.root ? (
        <FormAlert tone="error">{errors.root.message}</FormAlert>
      ) : null}
      <Button type="submit" fullWidth loading={isSubmitting}>
        {t.submit}
      </Button>
    </Form>
  );
}
