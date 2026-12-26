import { RowLink } from "@/components/shared/admin";
import { orderHref } from "@/lib/admin/orders/orders-href";
import type { PaymentOrderProps } from "@/types/components/pages/admin-billing";

// The order a payment belongs to; a correction says so.
export function PaymentOrder({ row, t }: PaymentOrderProps) {
  return (
    <div className="flex min-w-28 flex-col">
      {row.order ? (
        <RowLink href={orderHref(row.order.id)}>{row.order.number}</RowLink>
      ) : (
        t.payments.none
      )}
      {row.reversalOf ? (
        <span className="text-xs text-fg-muted">{t.payments.reversal}</span>
      ) : null}
    </div>
  );
}
