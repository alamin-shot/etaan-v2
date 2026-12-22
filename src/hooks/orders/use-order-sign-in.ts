"use client";

import { useState } from "react";

import { useAfterLogin } from "@/hooks/auth/use-after-login";
import { useCodeForm } from "@/hooks/auth/use-code-form";
import { useLoginPrompt } from "@/hooks/auth/use-login-prompt";
import { useOtpStep } from "@/hooks/auth/use-otp-step";
import { authErrorText } from "@/lib/auth/auth-error-text";
import { loginUrl } from "@/lib/auth/login-url";
import type { AuthMessages } from "@/types/forms/auth";
import type { OrderSignInApi } from "@/types/hooks/orders";

const service = () => import("@/services/auth/otp");

// Signing in from the success page (D-230, D-232): the code goes to the order's phone, and
// useAfterLogin adds this order to the account, then loads the same page again.
export function useOrderSignIn(
  orderId: string,
  phone: string,
  t: AuthMessages,
): OrderSignInApi {
  const page = `/order/${orderId}/success`;
  const prompt = useLoginPrompt("order-success");
  const step = useOtpStep();
  const code = useCodeForm(t, step.target !== null);
  const afterLogin = useAfterLogin();
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const send = async () => {
    setSending(true);
    setError("");
    const target = { channel: "sms", phone } as const;
    const result = await (await service()).sendOtp(target);
    setSending(false);
    if (!result.ok) {
      if (step.target) return code.showError(result.error);
      return setError(authErrorText(result.error, t));
    }
    if (step.target) step.restart(result.data.resendAfter);
    else step.start(target, result.data.resendAfter);
  };
  return {
    // The prompt hides while a text field has focus (D-230), except its own code field.
    visible: prompt.visible || step.target !== null,
    step,
    codeForm: code.form,
    sending,
    error,
    send: () => void send(),
    onVerify: async ({ code: value, remember }) => {
      if (!step.target) return;
      const { verifyOtp } = await service();
      const result = await verifyOtp(step.target, value, remember);
      if (result.ok) return afterLogin(result.data.user, page);
      code.showError(result.error);
    },
    changeNumber: () => window.location.assign(loginUrl(page, "")),
    dismiss: () => {
      step.clear();
      prompt.dismiss();
    },
  };
}
