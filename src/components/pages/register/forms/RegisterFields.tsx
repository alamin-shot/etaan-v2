"use client";

import { ContactTabs } from "./ContactTabs";
import { TermsLabel } from "./TermsLabel";
import {
  CheckboxField,
  Form,
  FormAlert,
  PasswordField,
  TextField,
} from "@/components/shared/form";
import { Button } from "@/components/ui/button";
import type { RegisterFieldsProps } from "@/types/components/pages/register";

// The register form itself (D-141, D-237): names, email or mobile, password, terms.
export function RegisterFields({ t, form, onSubmit }: RegisterFieldsProps) {
  const { isSubmitting, errors } = form.formState;
  return (
    <Form form={form} onSubmit={onSubmit} className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          name="firstName"
          autoComplete="given-name"
          label={t.firstName}
        />
        <TextField
          name="lastName"
          autoComplete="family-name"
          label={t.lastName}
        />
      </div>
      <ContactTabs
        t={t}
        value={form.watch("contact")}
        onChange={(contact) => form.setValue("contact", contact)}
      />
      <PasswordField
        name="password"
        autoComplete="new-password"
        label={t.passwordLabel}
        hint={t.passwordHint}
        showPasswordLabel={t.showPassword}
        hidePasswordLabel={t.hidePassword}
      />
      <CheckboxField name="acceptTerms" label={<TermsLabel t={t} />} />
      {errors.root?.message && (
        <FormAlert tone="error">{errors.root.message}</FormAlert>
      )}
      <Button
        type="submit"
        fullWidth
        loading={isSubmitting}
        loadingLabel={t.sending}
      >
        {t.createAccount}
      </Button>
    </Form>
  );
}
