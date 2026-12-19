"use client";

import { Form, FormAlert, OtpField } from "@/components/shared/form";
import { Button } from "@/components/ui/button";
import { useTwoFactor } from "@/hooks/admin/auth/use-two-factor";
import type { TwoFactorFormProps } from "@/types/components/pages/admin-login";

// The 6-digit code. After too many wrong codes (or too long) only "Back to sign-in" is left.
export function TwoFactorForm({ t, returnTo }: TwoFactorFormProps) {
  const { form, onSubmit, ended } = useTwoFactor(
    t.twoFactor,
    t.login.failed,
    returnTo,
  );
  const { isSubmitting, errors } = form.formState;
  return (
    <Form form={form} onSubmit={onSubmit} className="flex flex-col gap-4">
      {!ended && <OtpField name="code" label={t.twoFactor.code} required />}
      {errors.root?.message && (
        <FormAlert tone="error">{errors.root.message}</FormAlert>
      )}
      {ended ? (
        <Button href="/admin/login" variant="primary" fullWidth>
          {t.twoFactor.backToSignIn}
        </Button>
      ) : (
        <>
          <Button
            type="submit"
            fullWidth
            loading={isSubmitting}
            loadingLabel={t.twoFactor.verifying}
          >
            {t.twoFactor.verify}
          </Button>
          <Button href="/admin/login" variant="link">
            {t.twoFactor.backToSignIn}
          </Button>
        </>
      )}
    </Form>
  );
}
