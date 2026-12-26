import { AddressBlock } from "@/components/features/orders";
import { Barcode } from "@/components/shared/admin/Barcode";
import { formatMoney } from "@/lib/money/format-money";
import { fill } from "@/lib/text/fill";
import type { ParcelLabelProps } from "@/types/components/pages/admin-order-print";

// Who it goes to, what the courier collects, and a barcode of the tracking number (before shipping:
// the order number).
export function ParcelLabel({ order, store, t }: ParcelLabelProps) {
  const { number, courier, status, pricing, lines } = order;
  const collect = (order.toCollect ?? pricing.total).amount;
  const due = status.money === "due" && collect > 0;
  const pieces = lines.reduce((sum, { qty }) => sum + qty, 0);
  return (
    <article className="print-sheet parcel-label flex flex-col gap-3 p-4 text-sm print:p-0">
      <header className="border-b border-border pb-2 text-xs">
        <p>
          {t.from}: <strong>{store.name}</strong>
        </p>
        <p>{[store.phone, store.address].filter(Boolean).join(", ")}</p>
      </header>
      <section className="flex-1 text-base">
        <h2 className="text-xs">{t.to}</h2>
        <AddressBlock address={order.address} />
      </section>
      <p className="border-2 border-fg p-2 text-center text-xl font-bold">
        {due ? `${t.collect} ${formatMoney(collect)}` : t.paid}
      </p>
      <Barcode
        text={courier?.trackingNumber ?? number}
        className="flex h-24 flex-col gap-1 text-xs"
      />
      <p className="flex justify-between text-xs">
        <span>
          {t.order}: {number}
        </span>
        <span>{fill(t.items, { count: pieces })}</span>
      </p>
    </article>
  );
}
