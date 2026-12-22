import { PrintLines } from "./PrintLines";
import { PrintTotals } from "./PrintTotals";
import { AddressBlock } from "@/components/features/orders";
import { siteConfig } from "@/config/site/site";
import { formatLongDate } from "@/lib/date/format-long-date";
import type { PrintSheetProps } from "@/types/components/pages/admin-order-print";

// One A4 sheet, always dark text on white. The shop's legal details join when they are known
// (plan 22 P8).
export function PrintSheet({ order, kind, t }: PrintSheetProps) {
  const { supportPhone, name } = siteConfig;
  return (
    <article className="print-sheet flex flex-col gap-8 p-8 text-sm print:p-0">
      <header className="flex justify-between gap-6">
        <div>
          <p className="text-lg font-bold">{name}</p>
          {supportPhone ? <p>{supportPhone}</p> : null}
        </div>
        <div className="text-end">
          <h1 className="text-lg font-bold">
            {kind === "invoice" ? t.invoice : t.packingSlip}
          </h1>
          <p className="font-bold">{order.number}</p>
          <p>
            {t.orderDate}: {formatLongDate(order.placedAt)}
          </p>
        </div>
      </header>
      <section aria-labelledby="print-address" className="flex flex-col gap-1">
        <h2 id="print-address" className="font-bold">
          {t.deliverTo}
        </h2>
        <AddressBlock address={order.address} />
      </section>
      <PrintLines order={order} kind={kind} t={t} />
      <PrintTotals order={order} kind={kind} t={t} />
    </article>
  );
}
