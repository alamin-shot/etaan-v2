import type { InvoiceNumbersProps } from "@/types/components/pages/admin-order-print";

// The invoice's own number and the shop's BIN, once there are any.
export function InvoiceNumbers({ billing, t }: InvoiceNumbersProps) {
  const { invoiceNumber, bin } = billing;
  return (
    <>
      {invoiceNumber ? (
        <p>
          {t.invoiceNo}: {invoiceNumber}
        </p>
      ) : null}
      {bin ? (
        <p>
          {t.bin}: {bin}
        </p>
      ) : null}
    </>
  );
}
