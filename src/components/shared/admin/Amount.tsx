import { formatMoney } from "@/lib/money/format-money";
import type { AmountProps } from "@/types/components/shared/admin-page";

// An amount in a list: digits stand under digits.
export function Amount({ money, minus = false }: AmountProps) {
  const text = formatMoney(money.amount);
  return (
    <span className="whitespace-nowrap tabular-nums">
      {minus ? `−${text}` : text}
    </span>
  );
}
