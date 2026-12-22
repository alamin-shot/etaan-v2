import { CheckoutSummary } from "./CheckoutSummary";
import { HoldTimer } from "./HoldTimer";
import { AddressScreen } from "@/components/pages/checkout/address/AddressScreen";
import { PaymentScreen } from "@/components/pages/checkout/payment/PaymentScreen";
import { ReviewScreen } from "@/components/pages/checkout/review/ReviewScreen";
import { requireCheckout } from "@/services/checkout/require-checkout";
import type { CheckoutBodyProps } from "@/types/components/pages/checkout";

const SCREENS = {
  address: AddressScreen,
  payment: PaymentScreen,
  review: ReviewScreen,
};

// The per-request part: the checkout from the server, the screen of this step, and the order
// summary beside it (folded above it on phones).
export async function CheckoutBody({
  step,
  searchParams,
  t,
}: CheckoutBodyProps) {
  const { cid } = await searchParams;
  const checkout = await requireCheckout(step, cid);
  const Screen = SCREENS[step];
  return (
    <div className="grid items-start gap-8 lg:grid-cols-[1fr_24rem]">
      <CheckoutSummary checkout={checkout} t={t} />
      <div className="flex min-w-0 flex-col gap-6 lg:col-start-1 lg:row-start-1">
        <HoldTimer heldUntil={checkout.heldUntil} labels={t} />
        <Screen checkout={checkout} t={t} />
      </div>
    </div>
  );
}
