import { RowLink } from "@/components/shared/admin";
import { orderHref } from "@/lib/admin/orders/orders-href";
import type { StockChangeProps } from "@/types/components/pages/admin-stock-tools";

// Why it changed, with the order or the note behind it.
export function StockReason({ row, t }: StockChangeProps) {
  return (
    <div className="flex flex-col">
      <span>{t.reasons[row.reason]}</span>
      {row.order ? (
        <RowLink href={orderHref(row.order.id)}>{row.order.number}</RowLink>
      ) : null}
      {row.note ? (
        <span className="text-xs break-words text-fg-muted">{row.note}</span>
      ) : null}
    </div>
  );
}
