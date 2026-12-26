import { formatMoney } from "@/lib/money/format-money";
import { fill } from "@/lib/text/fill";
import type { PaymentLineProps } from "@/types/components/features/orders";

// Cash on delivery in words: still to pay, paid in advance, paid, or nothing to pay (cancelled,
// returned).
export function PaymentLine({ money, total, toCollect, t }: PaymentLineProps) {
  if (money === "nothing_due") return <p>{t.nothingDue}</p>;
  if (money === "prepaid") return <p>{t.prepaid}</p>;
  if (money !== "due") return <p>{t.paid}</p>;
  const due = (toCollect ?? total).amount;
  return <p>{fill(t.payOnDelivery, { total: formatMoney(due) })}</p>;
}
