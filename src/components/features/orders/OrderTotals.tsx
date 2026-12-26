import { DiscountRow } from "@/components/shared/discount-row";
import { PriceTag } from "@/components/ui/price-tag";
import type { OrderTotalsProps } from "@/types/components/features/orders";

const ROW = "flex items-baseline justify-between gap-4";

// Subtotal, delivery fee and total, all from the server.
export function OrderTotals({ pricing, t }: OrderTotalsProps) {
  const { delivery } = pricing;
  return (
    <dl className="flex flex-col gap-2 text-sm">
      <div className={ROW}>
        <dt>{t.subtotal}</dt>
        <dd>
          <PriceTag amount={pricing.subtotal.amount} />
        </dd>
      </div>
      <DiscountRow discount={pricing.discount} label={t.discount} />
      <div className={ROW}>
        <dt>{t.delivery}</dt>
        <dd>
          {!delivery ? (
            <span className="text-fg-muted">{t.deliveryPending}</span>
          ) : delivery.amount === 0 ? (
            t.free
          ) : (
            <PriceTag amount={delivery.amount} />
          )}
        </dd>
      </div>
      <div className={`${ROW} border-t border-border pt-3 text-base font-bold`}>
        <dt>{t.total}</dt>
        <dd>
          <PriceTag amount={pricing.total.amount} variant="large" />
        </dd>
      </div>
    </dl>
  );
}
