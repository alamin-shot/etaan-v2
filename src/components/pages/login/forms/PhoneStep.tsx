"use client";

import { Form, FormAlert, PhoneField } from "@/components/shared/form";
import { Button } from "@/components/ui/button";
import type { PhoneStepProps } from "@/types/components/pages/login";

// Step 1 of the phone sign-in: one field, "Send code" (D-230).
export function PhoneStep({ t, form, onSendCode }: PhoneStepProps) {
  const { isSubmitting, errors } = form.formState;
  return (
    <Form form={form} onSubmit={onSendCode} className="flex flex-col gap-4">
      <PhoneField
        name="phone"
        label={t.phoneLabel}
        hint={t.phoneHint}
        prefix={t.phonePrefix}
        enterKeyHint="send"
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
        {t.sendCode}
      </Button>
    </Form>
  );
}
