"use client";

import { useState } from "react";

import { useAccountUser } from "@/hooks/account/use-account-user";
import { useCodeForm } from "@/hooks/auth/use-code-form";
import { useContactForm } from "@/hooks/auth/use-contact-form";
import { useOtpStep } from "@/hooks/auth/use-otp-step";
import { toOtpTarget } from "@/lib/auth/to-otp-target";
import type { AppError } from "@/types/api/result";
import type { OtpChannel, OtpTarget } from "@/types/api/auth";
import type { AuthMessages } from "@/types/forms/auth";
import type { AddContactState } from "@/types/hooks/account";

const services = () => import("@/services/account/contact");

// "Add phone" / "Add email" on /account (D-246, D-247): the row opens in place → number or email
// → "Send code" → the code → added and verified ("Phone added." / "Email added."). Reuses the
// sign-in form hooks; the code is checked on the server with the same limits as sign-in.
export function useAddContact(
  t: AuthMessages,
  channel: OtpChannel,
): AddContactState {
  const [open, setOpen] = useState(false);
  const [added, setAdded] = useState(false);
  const contact = useContactForm(t, channel);
  const step = useOtpStep();
  const code = useCodeForm(t, step.target !== null);
  const afterChange = useAccountUser();

  const send = async (target: OtpTarget, onError: (e: AppError) => void) => {
    const result = await (await services()).sendContactCode(target);
    if (!result.ok) return onError(result.error);
    if (step.target) step.restart(result.data.resendAfter);
    else step.start(target, result.data.resendAfter);
  };
  const close = () => {
    setOpen(false);
    step.clear();
    contact.form.reset();
    code.form.reset();
  };

  return {
    channel,
    open,
    added,
    contactForm: contact.form,
    codeForm: code.form,
    step,
    start: () => setOpen(true),
    cancel: close,
    onSendCode: async (values) => {
      const target = toOtpTarget(values);
      if (target) await send(target, contact.showError);
    },
    onVerify: async ({ code: value }) => {
      if (!step.target) return;
      const { verifyContactCode } = await services();
      const result = await verifyContactCode(step.target, value);
      if (!result.ok) {
        if (result.error.code !== "CONTACT_IN_USE")
          return code.showError(result.error);
        step.clear();
        return contact.showError(result.error);
      }
      close();
      setAdded(true);
      afterChange(result.data.user);
    },
    resend: async () => {
      if (step.target) await send(step.target, code.showError);
    },
  };
}
