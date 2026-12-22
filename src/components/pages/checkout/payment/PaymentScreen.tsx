import { PaymentForm } from "./PaymentForm";
import { ProblemNote } from "@/components/pages/checkout/sections/ProblemNote";
import { phoneCodeOn } from "@/lib/checkout/phone-code-on";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { formatMoney } from "@/lib/money/format-money";
import { fill } from "@/lib/text/fill";
import type { CheckoutScreenProps } from "@/types/components/pages/checkout";

// Screen 2 (L8): the methods the server offers. Over the limit, cash on delivery is explained
// instead of offered (D-049). A changed phone starts a fresh form (key).
export async function PaymentScreen({ checkout, t }: CheckoutScreenProps) {
  const tAuth = await getDictionary("auth");
  const phone = checkout.address?.phone ?? "";
  const cod = checkout.paymentMethods.find((method) => method.id === "cod");
  const max = formatMoney(checkout.codMaxAmount.amount);
  return (
    <section aria-labelledby="payment-title" className="flex flex-col gap-4">
      <h2 id="payment-title" className="text-lg font-bold">
        {t.stepPayment}
      </h2>
      {cod?.available ? (
        <PaymentForm
          key={phone}
          checkoutId={checkout.id}
          phone={phone}
          askCode={phoneCodeOn()}
          t={t}
          tAuth={tAuth}
        />
      ) : (
        <ProblemNote
          problem={{ text: fill(t.codLimit, { max }), toBag: true }}
          openBag={t.openBag}
        />
      )}
    </section>
  );
}
