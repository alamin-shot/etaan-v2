"use client";

import { useEffect, useRef } from "react";

import { useAfterLogin } from "@/hooks/auth/use-after-login";
import { useCodeForm } from "@/hooks/auth/use-code-form";
import { useOtpStep } from "@/hooks/auth/use-otp-step";
import { usePhoneForm } from "@/hooks/auth/use-phone-form";
import { toBdPhone } from "@/lib/auth/to-bd-phone";
import type { AppError } from "@/types/api/result";
import type { AuthMessages } from "@/types/forms/auth";
import type { PhoneLoginState } from "@/types/hooks/auth";

const services = () => import("@/services/auth/otp");

// Phone-first sign-in (D-230): number → "Send code" → 6-digit code → signed in. Unknown numbers
// become new accounts on the server (D-091). Service code loads on first use.
export function usePhoneLogin(t: AuthMessages): PhoneLoginState {
  const phone = usePhoneForm(t);
  const step = useOtpStep();
  const code = useCodeForm(t, step.phone);
  const afterLogin = useAfterLogin();
  // After "Change number" the code step is gone: focus goes back to the number field.
  const backToPhone = useRef(false);
  const { setFocus } = phone.form;
  useEffect(() => {
    if (step.phone || !backToPhone.current) return;
    backToPhone.current = false;
    setFocus("phone");
  }, [step.phone, setFocus]);

  const send = async (e164: string, onError: (e: AppError) => void) => {
    const result = await (await services()).sendOtp(e164, "login");
    if (!result.ok) return onError(result.error);
    if (step.phone === e164) step.restart(result.data.resendAfter);
    else step.start(e164, result.data.resendAfter);
  };

  return {
    phoneForm: phone.form,
    codeForm: code.form,
    step,
    onSendCode: async ({ phone: input }) => {
      const e164 = toBdPhone(input);
      if (e164) await send(e164, phone.showError);
    },
    onVerify: async ({ code: value, remember }) => {
      if (!step.phone) return;
      const { verifyLoginOtp } = await services();
      const result = await verifyLoginOtp(step.phone, value, remember);
      if (result.ok) return afterLogin(result.data.user);
      code.showError(result.error);
    },
    resend: async () => {
      if (step.phone) await send(step.phone, code.showError);
    },
    changeNumber: () => {
      backToPhone.current = true;
      step.clear();
      code.form.reset();
    },
  };
}
