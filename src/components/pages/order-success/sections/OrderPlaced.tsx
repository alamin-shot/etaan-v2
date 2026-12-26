import { OrderSignIn } from "@/components/pages/order-success/forms/OrderSignIn";
import { OrderDetails, PaymentLine } from "@/components/features/orders";
import { Button } from "@/components/ui/button";
import { customerSignInOpen } from "@/lib/auth/customer-sign-in-open";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getStoreDetails } from "@/services/content/get-store-details";
import type { OrderPlacedProps } from "@/types/components/pages/order-success";

// The thank-you: order number, what to pay, the whole order, and the sign-in offer (D-230) when
// customers can sign in (D-293).
export async function OrderPlaced({ order, t }: OrderPlacedProps) {
  const [tAuth, { phone }] = await Promise.all([
    getDictionary("auth"),
    getStoreDetails(),
  ]);
  return (
    <>
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold caps">{t.thankYou}</h1>
        <p>
          {t.orderNumber}: <strong>{order.number}</strong>
        </p>
        <PaymentLine
          money={order.status.money}
          total={order.pricing.total}
          toCollect={order.toCollect}
          t={t}
        />
      </div>
      <OrderDetails order={order} phone={phone} t={t} />
      {customerSignInOpen() && (
        <OrderSignIn orderId={order.id} phone={order.address.phone} t={tAuth} />
      )}
      <Button href="/" variant="outline" className="self-start">
        {t.continueShopping}
      </Button>
    </>
  );
}
