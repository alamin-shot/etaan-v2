import { Button } from "@/components/ui/button";
import { orderPrintHref } from "@/lib/admin/orders/orders-href";
import { fill } from "@/lib/text/fill";
import type { PrintInvoiceProps } from "@/types/components/pages/admin-billing";

// Opens the invoice as a print page.
export function PrintInvoice({ row, t }: PrintInvoiceProps) {
  return (
    <Button
      href={orderPrintHref(row.order.id, "invoice")}
      target="_blank"
      variant="link"
      size="sm"
      className="self-start"
      aria-label={fill(t.printNamed, { number: row.number })}
    >
      {t.print}
    </Button>
  );
}
