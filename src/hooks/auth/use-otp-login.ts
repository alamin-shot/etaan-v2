"use client";

import { useEffect, useRef } from "react";
import { useWatch } from "react-hook-form";

import { useAfterLogin } from "@/hooks/auth/use-after-login";
import { useCodeForm } from "@/hooks/auth/use-code-form";
import { useContactForm } from "@/hooks/auth/use-contact-form";
import { useOtpStep } from "@/hooks/auth/use-otp-step";
import { toOtpTarget } from "@/lib/auth/to-otp-target";
import type { AppError } from "@/types/api/result";
import type { OtpTarget } from "@/types/api/auth";
import type { AuthMessages } from "@/types/forms/auth";
import type { OtpLoginState } from "@/types/hooks/auth";

const services = () => import("@/services/auth/otp");

// The one customer sign-in (D-240): phone or email → "Send code" → 6-digit code → signed in. An
// unknown phone/email becomes a new account on the server. Service code loads on first use.
export function useOtpLogin(t: AuthMessages): OtpLoginState {
  const contact = useContactForm(t);
  const step = useOtpStep();
  const code = useCodeForm(t, step.target !== null);
  const afterLogin = useAfterLogin();
  // After "Change number/email" the code step is gone: focus goes back to that field.
  const backToContact = useRef(false);
  const { setFocus, getValues, setValue, clearErrors } = contact.form;
  const channel = useWatch({ control: contact.form.control, name: "channel" });
  useEffect(() => {
    if (step.target || !backToContact.current) return;
    backToContact.current = false;
    setFocus(getValues("channel") === "sms" ? "phone" : "email");
  }, [step.target, setFocus, getValues]);

  const send = async (target: OtpTarget, onError: (e: AppError) => void) => {
    const result = await (await services()).sendOtp(target);
    if (!result.ok) return onError(result.error);
    if (step.target) step.restart(result.data.resendAfter);
    else step.start(target, result.data.resendAfter);
  };

  return {
    contactForm: contact.form,
    codeForm: code.form,
    step,
    channel,
    setChannel: (next) => {
      clearErrors();
      setValue("channel", next);
    },
    onSendCode: async (values) => {
      const target = toOtpTarget(values);
      if (target) await send(target, contact.showError);
    },
    onVerify: async ({ code: value, remember }) => {
      if (!step.target) return;
      const { verifyOtp } = await services();
      const result = await verifyOtp(step.target, value, remember);
      if (result.ok) return afterLogin(result.data.user);
      code.showError(result.error);
    },
    resend: async () => {
      if (step.target) await send(step.target, code.showError);
    },
    changeContact: () => {
      backToContact.current = true;
      step.clear();
      code.form.reset();
    },
  };
}
