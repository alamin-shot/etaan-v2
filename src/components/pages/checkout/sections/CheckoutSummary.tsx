import { OrderLines, OrderTotals } from "@/components/features/orders";
import { Accordion } from "@/components/ui/accordion";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { formatMoney } from "@/lib/money/format-money";
import type { CheckoutScreenProps } from "@/types/components/pages/checkout";

// Items and totals: folded on phones with the total in its title, open beside the form from lg.
export async function CheckoutSummary({ checkout, t }: CheckoutScreenProps) {
  const tOrders = await getDictionary("orders");
  const content = (
    <div className="flex flex-col gap-4 text-fg">
      <OrderLines lines={checkout.lines} t={tOrders} />
      <OrderTotals pricing={checkout.pricing} t={tOrders} />
    </div>
  );
  const total = formatMoney(checkout.pricing.total.amount);
  return (
    <>
      <Accordion
        className="lg:hidden"
        items={[{ id: "summary", title: `${t.summary} · ${total}`, content }]}
      />
      <section
        aria-labelledby="checkout-summary"
        className="hidden flex-col gap-4 border border-border p-5 lg:col-start-2 lg:row-start-1 lg:flex"
      >
        <h2 id="checkout-summary" className="text-lg font-bold">
          {t.summary}
        </h2>
        {content}
      </section>
    </>
  );
}
