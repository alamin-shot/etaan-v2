import { OrderTotals } from "@/components/features/orders";
import { formatMoney } from "@/lib/money/format-money";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { fill } from "@/lib/text/fill";
import type { PrintSheetProps } from "@/types/components/pages/admin-order-print";

// Invoice: subtotal, delivery and total. Both sheets: the cash the courier must collect.
export async function PrintTotals({ order, kind, t }: PrintSheetProps) {
  const { money } = order.status;
  const total = formatMoney(order.pricing.total.amount);
  return (
    <section className="flex flex-col gap-4 self-end">
      {kind === "invoice" ? (
        <OrderTotals
          pricing={order.pricing}
          t={await getDictionary("orders")}
        />
      ) : null}
      {money === "due" ? (
        <p className="text-base font-bold">{fill(t.collect, { total })}</p>
      ) : null}
      {money === "collected" || money === "settled" ? <p>{t.paid}</p> : null}
    </section>
  );
}
