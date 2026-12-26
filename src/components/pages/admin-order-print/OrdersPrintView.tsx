import { OrdersPrintData } from "./OrdersPrintData";
import { PrintPage } from "@/components/shared/admin/print";
import type { OrdersPrintViewProps } from "@/types/components/pages/admin-order-print";

// The packing slips or invoices of the ticked orders (D-310, plan 25 K), one sheet each.
export function OrdersPrintView(props: OrdersPrintViewProps) {
  return (
    <PrintPage>
      <OrdersPrintData {...props} />
    </PrintPage>
  );
}
