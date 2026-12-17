"use client";

import { RegisterFields } from "./RegisterFields";
import { AuthDone, CodeStep } from "@/components/features/auth";
import { useRegister } from "@/hooks/auth/use-register";
import { toLocalPhone } from "@/lib/auth/to-bd-phone";
import { fill } from "@/lib/text/fill";
import type { AuthTextProps } from "@/types/components/pages/auth";

// Register flow (D-237): form → "Check your email", or form → SMS code → "You're all set".
export function RegisterForm({ t }: AuthTextProps) {
  const register = useRegister(t);
  const { phone, seconds } = register.step;
  if (register.done) {
    const email = register.done === "email";
    return (
      <AuthDone
        title={email ? t.registerEmailDoneTitle : t.registerPhoneDoneTitle}
        text={email ? t.registerEmailDoneText : t.registerPhoneDoneText}
        action={{ label: t.goToSignIn, href: "/login" }}
      />
    );
  }
  if (phone) {
    return (
      <CodeStep
        t={t}
        form={register.codeForm}
        onVerify={register.onVerify}
        intro={fill(t.registerPhoneCodeText, { phone: toLocalPhone(phone) })}
        seconds={seconds}
        onResend={() => void register.resend()}
        showRemember={false}
      />
    );
  }
  return (
    <RegisterFields t={t} form={register.form} onSubmit={register.onSubmit} />
  );
}
