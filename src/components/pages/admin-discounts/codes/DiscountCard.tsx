import { DiscountCode } from "./DiscountCode";
import { DiscountStatus } from "@/components/pages/admin-discounts/DiscountStatus";
import { discountText } from "@/lib/admin/discounts/discount-text";
import { usedText } from "@/lib/admin/discounts/used-text";
import { formatMoney } from "@/lib/money/format-money";
import type { DiscountCellProps } from "@/types/components/pages/admin-discount";

// One code on a phone.
export function DiscountCard({ row, t }: DiscountCellProps) {
  const c = t.columns;
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-start justify-between gap-3">
        <DiscountCode row={row} />
        <DiscountStatus status={row.status} label={t.status[row.status]} />
      </div>
      <span>{discountText(row, t)}</span>
      <p className="flex flex-wrap gap-x-4 text-fg-muted">
        <span>
          {c.used}: {usedText(row, t)}
        </span>
        <span>
          {c.given}: {formatMoney(row.givenAway.amount)}
        </span>
      </p>
    </div>
  );
}
