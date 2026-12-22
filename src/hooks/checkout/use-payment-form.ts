"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";

import { useCheckoutNavigation } from "./use-checkout-navigation";
import { useCodeForm } from "@/hooks/auth/use-code-form";
import { useOtpStep } from "@/hooks/auth/use-otp-step";
import { useLazyZodResolver } from "@/hooks/form/use-lazy-zod-resolver";
import { useCartStore } from "@/hooks/store/use-cart-store";
import { cartBasket } from "@/lib/analytics/to-items";
import { authErrorText } from "@/lib/auth/auth-error-text";
import { checkoutProblem } from "@/lib/checkout/checkout-problem";
import { loadPaymentSchema } from "@/lib/checkout/schema-loaders";
import { trackEvent } from "@/services/analytics/track-event";
import { selectCart } from "@/store/cart/cart-selectors";
import type { PaymentFormValues } from "@/types/forms/checkout";
import type { PaymentFormApi } from "@/types/hooks/checkout";
import type { PaymentFormProps } from "@/types/components/pages/checkout";

const service = () => import("@/services/checkout/checkout");

// The payment screen (L8): the chosen method goes to the server. If it answers that the phone must
// be confirmed first (D-282 Q5), a code is sent and the code step opens in place. At launch the
// backend never asks (D-300).
export function usePaymentForm(props: PaymentFormProps): PaymentFormApi {
  const { checkoutId, phone, t, tAuth } = props;
  const { leaving, goTo } = useCheckoutNavigation();
  const resolver = useLazyZodResolver(loadPaymentSchema, t);
  const form = useForm<PaymentFormValues>({
    resolver,
    defaultValues: { method: "cod" },
  });
  const step = useOtpStep(`cod:${checkoutId}`);
  const code = useCodeForm(tAuth, step.target !== null);
  const bag = useCartStore(selectCart);
  const [problem, setProblem] = useState<PaymentFormApi["problem"]>(null);

  const sendCode = async () => {
    const target = { channel: "sms", phone } as const;
    if (step.reopen(target)) return;
    const result = await (await service()).sendPhoneCode(checkoutId);
    if (!result.ok) {
      if (step.target) return code.showError(result.error);
      const text = authErrorText(result.error, tAuth);
      return setProblem({ text, toBag: false });
    }
    step.sent(target, result.data.resendAfter);
  };
  const saveMethod = async ({ method }: PaymentFormValues) => {
    setProblem(null);
    const result = await (
      await service()
    ).savePaymentMethod(checkoutId, method);
    const failure = result.ok ? null : result.error.code;
    if (!failure) {
      trackEvent({
        name: "add_payment_info",
        params: { ...cartBasket(bag), payment_type: method },
      });
    }
    if (!failure || failure === "ALREADY_PLACED") {
      return goTo("review", checkoutId);
    }
    if (failure === "COD_OTP_REQUIRED") return sendCode();
    step.clear();
    setProblem(checkoutProblem(failure, t));
  };

  return {
    form,
    codeForm: code.form,
    step,
    saving: form.formState.isSubmitting || leaving,
    problem,
    onSubmit: saveMethod,
    onVerify: async ({ code: value }) => {
      const { verifyPhoneCode } = await service();
      const result = await verifyPhoneCode(checkoutId, value);
      if (!result.ok) return code.showError(result.error);
      step.used();
      await saveMethod(form.getValues());
    },
    resend: () => void sendCode(),
    changeNumber: () => goTo("address", checkoutId),
  };
}
