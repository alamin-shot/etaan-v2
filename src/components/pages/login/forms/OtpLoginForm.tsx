"use client";

import { ContactStep } from "./ContactStep";
import { CodeStep } from "@/components/features/auth";
import { useOtpLogin } from "@/hooks/auth/use-otp-login";
import { toLocalPhone } from "@/lib/auth/to-bd-phone";
import { fill } from "@/lib/text/fill";
import type { AuthTextProps } from "@/types/components/pages/auth";

// The customer sign-in (D-240): where to send the code, then the code. Client leaf calling the
// super hook; the address is shown back in local form (01…) or as typed (email).
export function OtpLoginForm({ t }: AuthTextProps) {
  const login = useOtpLogin(t);
  const { target, seconds } = login.step;
  if (!target) {
    return (
      <ContactStep
        t={t}
        form={login.contactForm}
        channel={login.channel}
        onChannelChange={login.setChannel}
        onSendCode={login.onSendCode}
      />
    );
  }
  const sms = target.channel === "sms";
  const address = sms ? toLocalPhone(target.phone) : target.email;
  return (
    <CodeStep
      t={t}
      form={login.codeForm}
      onVerify={login.onVerify}
      sentText={
        sms
          ? fill(t.codeSentSms, { phone: address })
          : fill(t.codeSentEmail, { email: address })
      }
      label={fill(t.codeLabel, { phone: address })}
      help={sms ? undefined : t.emailHelp}
      seconds={seconds}
      onResend={() => void login.resend()}
      changeLabel={sms ? t.changeNumber : t.changeEmail}
      onChange={login.changeContact}
    />
  );
}
