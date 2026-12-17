"use client";

import { AuthAltLink } from "@/components/features/auth";
import { Form, FormAlert, PasswordField } from "@/components/shared/form";
import { Button } from "@/components/ui/button";
import { useResetPassword } from "@/hooks/auth/use-reset-password";
import type { AuthTextProps } from "@/types/components/pages/auth";

// Set a new password from the emailed link; a dead link offers a new one.
export function ResetPasswordForm({ t }: AuthTextProps) {
  const { form, onSubmit, linkInvalid } = useResetPassword(t);
  if (linkInvalid) {
    return (
      <div className="flex flex-col gap-3">
        <FormAlert tone="error">{t.linkInvalid}</FormAlert>
        <AuthAltLink label={t.newLink} href="/forgot-password" />
      </div>
    );
  }
  const { isSubmitting, errors } = form.formState;
  return (
    <Form form={form} onSubmit={onSubmit} className="flex flex-col gap-4">
      <PasswordField
        name="password"
        autoComplete="new-password"
        label={t.newPassword}
        hint={t.passwordHint}
        showPasswordLabel={t.showPassword}
        hidePasswordLabel={t.hidePassword}
      />
      {errors.root?.message && (
        <FormAlert tone="error">{errors.root.message}</FormAlert>
      )}
      <Button
        type="submit"
        fullWidth
        loading={isSubmitting}
        loadingLabel={t.sending}
      >
        {t.savePassword}
      </Button>
    </Form>
  );
}
