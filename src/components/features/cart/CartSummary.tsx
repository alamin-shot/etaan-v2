import { CheckoutButton } from "./CheckoutButton";
import { DiscountRow } from "@/components/shared/discount-row";
import { PriceTag } from "@/components/ui/price-tag";
import { isCheckoutBlocked } from "@/lib/cart/is-checkout-blocked";
import type { CartSummaryProps } from "@/types/components/features/cart";

// Subtotal, "delivery is calculated at checkout" and Checkout: the drawer's footer (with "View
// bag" as children) and the side column of /cart.
export function CartSummary({ cart, labels, children }: CartSummaryProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between text-base">
        <span>{labels.subtotal}</span>
        <PriceTag amount={cart.pricing.subtotal.amount} />
      </div>
      {cart.pricing.discount ? (
        <dl className="flex flex-col gap-3 text-base">
          <DiscountRow
            discount={cart.pricing.discount}
            label={labels.discount}
          />
          <div className="flex items-center justify-between font-bold">
            <dt>{labels.total}</dt>
            <dd>
              <PriceTag amount={cart.pricing.total.amount} />
            </dd>
          </div>
        </dl>
      ) : null}
      <p className="text-sm text-fg-muted">{labels.deliveryNote}</p>
      {children}
      <CheckoutButton labels={labels} blocked={isCheckoutBlocked(cart)} />
    </div>
  );
}
