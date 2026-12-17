"use client";

import { CodeStep } from "@/components/features/auth";
import {
  Form,
  FormAlert,
  PhoneField,
  TextField,
} from "@/components/shared/form";
import { Button } from "@/components/ui/button";
import { toLocalPhone } from "@/lib/auth/to-bd-phone";
import { fill } from "@/lib/text/fill";
import type { AddContactFormProps } from "@/types/components/pages/account";

// Add a phone or email inline (D-247): the field + "Send code" (+ "Cancel"), then the code step
// without "Keep me signed in"; "Change number/email" goes back to the field.
export function AddContactForm({ t, add }: AddContactFormProps) {
  const target = add.step.target;
  if (target) {
    const sms = target.channel === "sms";
    const address = sms ? toLocalPhone(target.phone) : target.email;
    return (
      <CodeStep
        t={t}
        form={add.codeForm}
        onVerify={add.onVerify}
        sentText={
          sms
            ? fill(t.codeSentSms, { phone: address })
            : fill(t.codeSentEmail, { email: address })
        }
        label={fill(t.codeLabel, { phone: address })}
        help={sms ? undefined : t.emailHelp}
        seconds={add.step.seconds}
        onResend={() => void add.resend()}
        changeLabel={sms ? t.changeNumber : t.changeEmail}
        onChange={add.step.clear}
        showRemember={false}
        verifyingLabel={t.checking}
      />
    );
  }
  const { isSubmitting, errors } = add.contactForm.formState;
  return (
    <Form
      form={add.contactForm}
      onSubmit={add.onSendCode}
      className="flex flex-col gap-4"
    >
      {add.channel === "sms" ? (
        <PhoneField
          name="phone"
          label={t.phoneLabel}
          prefix={t.phonePrefix}
          enterKeyHint="send"
        />
      ) : (
        <TextField
          name="email"
          type="email"
          autoComplete="email"
          label={t.emailLabel}
          enterKeyHint="send"
        />
      )}
      {errors.root?.message && (
        <FormAlert tone="error">{errors.root.message}</FormAlert>
      )}
      <div className="flex flex-wrap gap-2">
        <Button type="submit" loading={isSubmitting} loadingLabel={t.sending}>
          {t.sendCode}
        </Button>
        <Button variant="ghost" onClick={add.cancel}>
          {t.cancel}
        </Button>
      </div>
    </Form>
  );
}
