import { formatMoney } from "@/lib/money/format-money";
import { fill } from "@/lib/text/fill";
import type { Discount } from "@/types/api/admin/discounts";
import type { DiscountsText } from "@/types/forms/admin-discount";

// "15% off, at most ৳500"
export function discountText(
  {
    kind,
    value,
    maxDiscount,
  }: Pick<Discount, "kind" | "value" | "maxDiscount">,
  t: DiscountsText,
) {
  if (kind === "free_delivery") return t.freeDelivery;
  if (kind === "amount") return fill(t.amount, { amount: formatMoney(value) });
  return maxDiscount === null
    ? fill(t.percent, { value })
    : fill(t.percentMax, { value, max: formatMoney(maxDiscount) });
}
