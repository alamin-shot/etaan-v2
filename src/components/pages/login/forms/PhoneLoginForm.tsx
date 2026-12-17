"use client";

import { PhoneStep } from "./PhoneStep";
import { CodeStep } from "@/components/features/auth";
import { usePhoneLogin } from "@/hooks/auth/use-phone-login";
import { toLocalPhone } from "@/lib/auth/to-bd-phone";
import { fill } from "@/lib/text/fill";
import type { AuthTextProps } from "@/types/components/pages/auth";

// Phone-first sign-in (D-230): the number, then the code. Client leaf calling the super hook.
export function PhoneLoginForm({ t }: AuthTextProps) {
  const login = usePhoneLogin(t);
  const { phone, seconds } = login.step;
  if (!phone) {
    return (
      <PhoneStep t={t} form={login.phoneForm} onSendCode={login.onSendCode} />
    );
  }
  return (
    <CodeStep
      t={t}
      form={login.codeForm}
      onVerify={login.onVerify}
      intro={fill(t.codeLabel, { phone: toLocalPhone(phone) })}
      seconds={seconds}
      onResend={() => void login.resend()}
      onChangeNumber={login.changeNumber}
      showRemember
    />
  );
}
