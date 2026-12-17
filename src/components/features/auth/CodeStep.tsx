"use client";

import {
  CheckboxField,
  Form,
  FormAlert,
  OtpField,
} from "@/components/shared/form";
import { Button } from "@/components/ui/button";
import { fill } from "@/lib/text/fill";
import type { CodeStepProps } from "@/types/components/features/auth";

// Enter the 6-digit code; "Keep me signed in" (sign-in only); resend after the cooldown; change where it went.
export function CodeStep({
  t,
  form,
  onVerify,
  sentText,
  label,
  help,
  seconds,
  onResend,
  changeLabel,
  onChange,
  showRemember = true,
  verifyingLabel,
}: CodeStepProps) {
  const { isSubmitting, errors } = form.formState;
  return (
    <Form form={form} onSubmit={onVerify} className="flex flex-col gap-4">
      <FormAlert tone="info">{sentText}</FormAlert>
      <OtpField name="code" label={label} hint={help} />
      {showRemember && <CheckboxField name="remember" label={t.keepSignedIn} />}
      {errors.root?.message && (
        <FormAlert tone="error">{errors.root.message}</FormAlert>
      )}
      <Button
        type="submit"
        fullWidth
        loading={isSubmitting}
        loadingLabel={verifyingLabel ?? t.signingIn}
      >
        {t.continue}
      </Button>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Button
          variant="ghost"
          size="sm"
          disabled={seconds > 0}
          onClick={onResend}
        >
          {seconds > 0 ? fill(t.resendIn, { seconds }) : t.resend}
        </Button>
        <Button variant="ghost" size="sm" onClick={onChange}>
          {changeLabel}
        </Button>
      </div>
    </Form>
  );
}
