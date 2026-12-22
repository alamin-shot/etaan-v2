"use client";

import { MethodForm } from "./MethodForm";
import { CodeStep } from "@/components/features/auth";
import { usePaymentForm } from "@/hooks/checkout/use-payment-form";
import { toLocalPhone } from "@/lib/auth/to-bd-phone";
import { fill } from "@/lib/text/fill";
import type { PaymentFormProps } from "@/types/components/pages/checkout";

// The client leaf of screen 2: the method, then (when needed) the 6-digit phone code.
export function PaymentForm(props: PaymentFormProps) {
  const { t, tAuth } = props;
  const api = usePaymentForm(props);
  const phone = toLocalPhone(props.phone);
  if (!api.step.target) {
    const note = props.askCode ? t.codPhoneNote : t.codCallNote;
    return <MethodForm api={api} phoneNote={fill(note, { phone })} t={t} />;
  }
  return (
    <CodeStep
      t={tAuth}
      form={api.codeForm}
      onVerify={api.onVerify}
      sentText={fill(tAuth.codeSentSms, { phone })}
      label={fill(tAuth.codeLabel, { phone })}
      seconds={api.step.seconds}
      onResend={api.resend}
      changeLabel={tAuth.changeNumber}
      onChange={api.changeNumber}
      showRemember={false}
      verifyingLabel={tAuth.checking}
    />
  );
}
