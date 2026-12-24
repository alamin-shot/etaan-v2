import { EditorTitle } from "@/components/shared/admin/EditorTitle";
import { DeliveryBadge, MoneyBadge } from "@/components/shared/admin/list";
import { Button } from "@/components/ui/button";
import { ORDER_PRINTS } from "@/constants/admin/orders";
import { orderPrintHref, ordersHref } from "@/lib/admin/orders/orders-href";
import { formatFullTime } from "@/lib/date/format-full-time";
import type { OrderHeaderProps } from "@/types/components/pages/admin-order";

// Back to the list, the order number with both statuses, when it was placed, and the print pages.
export function OrderHeader({ order, canPrint, t }: OrderHeaderProps) {
  const label = {
    invoice: t.order.printInvoice,
    "packing-slip": t.order.printSlip,
  };
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <EditorTitle
        backHref={ordersHref({})}
        backLabel={t.order.back}
        title={order.number}
      >
        <DeliveryBadge status={order.status.delivery} t={t} />
        <MoneyBadge status={order.status.money} t={t} />
        <time dateTime={order.placedAt} className="text-sm text-fg-muted">
          {formatFullTime(order.placedAt)}
        </time>
      </EditorTitle>
      {canPrint ? (
        <div className="flex gap-3">
          {ORDER_PRINTS.map((kind) => (
            <Button
              key={kind}
              href={orderPrintHref(order.id, kind)}
              prefetch={false}
              target="_blank"
              variant="outline"
              size="sm"
            >
              {label[kind]}
            </Button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
