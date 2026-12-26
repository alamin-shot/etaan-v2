import { PrintData } from "./PrintData";
import { PrintPage } from "@/components/shared/admin/print";
import type { OrderPrintViewProps } from "@/types/components/pages/admin-order-print";

// The invoice or packing slip of one order.
export function OrderPrintView(props: OrderPrintViewProps) {
  return (
    <PrintPage>
      <PrintData {...props} />
    </PrintPage>
  );
}
