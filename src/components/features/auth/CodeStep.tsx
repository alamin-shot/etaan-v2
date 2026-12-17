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

// Enter the 6-digit code; resend after the cooldown; optionally change the number (D-230).
export function CodeStep({
  t,
  form,
  onVerify,
  intro,
  seconds,
  onResend,
  onChangeNumber,
  showRemember,
}: CodeStepProps) {
  const { isSubmitting, errors } = form.formState;
  return (
    <Form form={form} onSubmit={onVerify} className="flex flex-col gap-4">
      <OtpField name="code" label={intro} />
      {showRemember && <CheckboxField name="remember" label={t.keepSignedIn} />}
      {errors.root?.message && (
        <FormAlert tone="error">{errors.root.message}</FormAlert>
      )}
      <Button
        type="submit"
        fullWidth
        loading={isSubmitting}
        loadingLabel={t.signingIn}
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
        {onChangeNumber && (
          <Button variant="ghost" size="sm" onClick={onChangeNumber}>
            {t.changeNumber}
          </Button>
        )}
      </div>
    </Form>
  );
}
