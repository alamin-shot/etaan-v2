"use client";

import { CodeStep } from "@/components/features/auth";
import { FormAlert } from "@/components/shared/form";
import { LoginPrompt } from "@/components/shared/login-prompt";
import { Button } from "@/components/ui/button";
import { useOrderSignIn } from "@/hooks/orders/use-order-sign-in";
import { toLocalPhone } from "@/lib/auth/to-bd-phone";
import { fill } from "@/lib/text/fill";
import type { OrderSignInProps } from "@/types/components/pages/order-success";

// "Track your order and get updates" (D-230): one tap sends a code to the order's phone, and the
// code goes in right here. Never a modal, only for visitors who are not signed in.
export function OrderSignIn({ orderId, phone, t }: OrderSignInProps) {
  const api = useOrderSignIn(orderId, phone, t);
  if (!api.visible) return null;
  const local = toLocalPhone(phone);
  return (
    <LoginPrompt
      title={t.orderSuccessTitle}
      text={t.orderSuccessText}
      dismissLabel={t.promptDismiss}
      closeLabel={t.close}
      onDismiss={api.dismiss}
    >
      {api.step.target ? (
        <CodeStep
          t={t}
          form={api.codeForm}
          onVerify={api.onVerify}
          sentText={fill(t.codeSentSms, { phone: local })}
          label={fill(t.codeLabel, { phone: local })}
          seconds={api.step.seconds}
          onResend={api.send}
          changeLabel={t.changeNumber}
          onChange={api.changeNumber}
        />
      ) : (
        <>
          {api.error ? <FormAlert tone="error">{api.error}</FormAlert> : null}
          <p className="font-medium">{local}</p>
          <Button
            size="sm"
            loading={api.sending}
            loadingLabel={t.sending}
            onClick={api.send}
            className="self-start"
          >
            {t.orderSuccessAction}
          </Button>
        </>
      )}
    </LoginPrompt>
  );
}
