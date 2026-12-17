"use client";

import {
  CheckboxField,
  Form,
  FormAlert,
  PasswordField,
  TextField,
} from "@/components/shared/form";
import { Button } from "@/components/ui/button";
import { useEmailLogin } from "@/hooks/auth/use-email-login";
import type { AuthTextProps } from "@/types/components/pages/auth";

// Email + password, under "Other ways to sign in" (D-230). "Keep me signed in" on by default.
export function EmailLoginForm({ t }: AuthTextProps) {
  const { form, onSubmit } = useEmailLogin(t);
  const { isSubmitting, errors } = form.formState;
  return (
    <Form form={form} onSubmit={onSubmit} className="flex flex-col gap-4">
      <TextField
        name="email"
        type="email"
        autoComplete="email"
        label={t.emailLabel}
      />
      <PasswordField
        name="password"
        autoComplete="current-password"
        label={t.passwordLabel}
        showPasswordLabel={t.showPassword}
        hidePasswordLabel={t.hidePassword}
      />
      <CheckboxField name="remember" label={t.keepSignedIn} />
      {errors.root?.message && (
        <FormAlert tone="error">{errors.root.message}</FormAlert>
      )}
      <Button
        type="submit"
        fullWidth
        loading={isSubmitting}
        loadingLabel={t.signingIn}
      >
        {t.signIn}
      </Button>
    </Form>
  );
}
