import { formatMoney } from "@/lib/money/format-money";
import { fill } from "@/lib/text/fill";
import type { DiscountRowProps } from "@/types/components/shared/discount-row";

// "Discount (EID15)  −৳200" in a list of amounts; nothing without a
// discount (plan 24 G). One staff gave has no code, so only the word stays (D-319).
export function DiscountRow({ discount, label }: DiscountRowProps) {
  if (!discount) return null;
  const text = fill(label, { code: discount.code }).replace(" ()", "");
  return (
    <div className="flex items-baseline justify-between gap-4">
      <dt>{text}</dt>
      <dd className="tabular-nums">−{formatMoney(discount.amount.amount)}</dd>
    </div>
  );
}
