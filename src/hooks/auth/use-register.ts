"use client";

import { useState } from "react";

import { useCodeForm } from "@/hooks/auth/use-code-form";
import { useOtpStep } from "@/hooks/auth/use-otp-step";
import { useRegisterFields } from "@/hooks/auth/use-register-form";
import { REGISTER_RESEND_AFTER_S } from "@/constants/auth/session";
import type { AuthMessages } from "@/types/forms/auth";
import type { RegisterDone, RegisterState } from "@/types/hooks/auth";

const actions = () => import("@/services/auth/account-actions");
const otp = () => import("@/services/auth/otp");

// Register (D-237): always the same answer, never signed in afterwards. Email → "Check your email".
// Mobile number → the SMS code step, then "You're all set".
export function useRegister(t: AuthMessages): RegisterState {
  const fields = useRegisterFields(t);
  const step = useOtpStep();
  const code = useCodeForm(t, step.phone);
  const [done, setDone] = useState<RegisterDone>(null);
  return {
    form: fields.form,
    codeForm: code.form,
    step,
    done,
    onSubmit: async (values) => {
      const body = fields.toRequest(values);
      const result = await (await actions()).registerAccount(body);
      if (!result.ok) return fields.showError(result.error);
      if (body.phone) step.start(body.phone, REGISTER_RESEND_AFTER_S);
      else setDone("email");
    },
    onVerify: async ({ code: value }) => {
      if (!step.phone) return;
      const result = await (await otp()).verifyRegisterOtp(step.phone, value);
      if (result.ok) return setDone("phone");
      code.showError(result.error);
    },
    resend: async () => {
      if (!step.phone) return;
      const result = await (await otp()).sendOtp(step.phone, "register");
      if (result.ok) step.restart(result.data.resendAfter);
      else code.showError(result.error);
    },
  };
}
