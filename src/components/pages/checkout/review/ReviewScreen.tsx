import { ReviewActions } from "./ReviewActions";
import { ReviewBlock } from "./ReviewBlock";
import {
  AddressBlock,
  DeliveryTime,
  OrderTotals,
} from "@/components/features/orders";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { CheckoutScreenProps } from "@/types/components/pages/checkout";

// Screen 3 (L8): everything the customer agrees to, rendered on the server, then "Place order".
export async function ReviewScreen({ checkout, t }: CheckoutScreenProps) {
  const [tOrders, tAuth] = await Promise.all([
    getDictionary("orders"),
    getDictionary("auth"),
  ]);
  const links = { terms: tAuth.termsLink, privacy: tAuth.privacyLink };
  const { id, address, delivery } = checkout;
  return (
    <section aria-labelledby="review-title" className="flex flex-col gap-6">
      <h2 id="review-title" className="text-lg font-bold">
        {t.stepReview}
      </h2>
      <ReviewBlock
        title={tOrders.deliverTo}
        changeText={t.change}
        changeLabel={t.changeAddress}
        changeStep="address"
        checkoutId={id}
      >
        {address ? <AddressBlock address={address} /> : null}
        {delivery ? <DeliveryTime delivery={delivery} t={tOrders} /> : null}
      </ReviewBlock>
      <ReviewBlock
        title={tOrders.payment}
        changeText={t.change}
        changeLabel={t.changePayment}
        changeStep="payment"
        checkoutId={id}
      >
        <p className="text-sm">{tOrders.cod}</p>
      </ReviewBlock>
      <div className="lg:hidden">
        <OrderTotals pricing={checkout.pricing} t={tOrders} />
      </div>
      <ReviewActions checkoutId={id} t={t} links={links} />
    </section>
  );
}
