import { InvoiceNumbers } from "./InvoiceNumbers";
import { PrintLines } from "./PrintLines";
import { PrintTotals } from "./PrintTotals";
import { AddressBlock } from "@/components/features/orders";
import { formatLongDate } from "@/lib/date/format-long-date";
import { getStoreDetails } from "@/services/content/get-store-details";
import type { PrintSheetProps } from "@/types/components/pages/admin-order-print";

// One A4 sheet, always dark text on white. The shop's legal details join when they are known
// (plan 22 P8).
export async function PrintSheet({ order, kind, many, t }: PrintSheetProps) {
  const { name, phone, address } = await getStoreDetails();
  // Several sheets share one page, which has its own h1.
  const Title = many ? "h2" : "h1";
  const Section = many ? "h3" : "h2";
  const addressId = `print-address-${order.id}`;
  return (
    <article className="print-sheet flex flex-col gap-8 p-8 text-sm print:p-0">
      <header className="flex justify-between gap-6">
        <div>
          <p className="text-lg font-bold">{name}</p>
          {address ? (
            <p className="max-w-xs whitespace-pre-line">{address}</p>
          ) : null}
          {phone ? <p>{phone}</p> : null}
        </div>
        <div className="text-end">
          <Title className="text-lg font-bold">
            {kind === "invoice" ? t.invoice : t.packingSlip}
          </Title>
          <p className="font-bold">{order.number}</p>
          {kind === "invoice" && order.billing ? (
            <InvoiceNumbers billing={order.billing} t={t} />
          ) : null}
          <p>
            {t.orderDate}: {formatLongDate(order.placedAt)}
          </p>
        </div>
      </header>
      <section aria-labelledby={addressId} className="flex flex-col gap-1">
        <Section id={addressId} className="font-bold">
          {t.deliverTo}
        </Section>
        <AddressBlock address={order.address} />
      </section>
      <PrintLines order={order} kind={kind} t={t} />
      <PrintTotals order={order} kind={kind} t={t} />
    </article>
  );
}
