import { OrderPrintView } from "@/components/pages/admin-order-print";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("invoiceTitle");

// A4 print page (L11): dynamic per request, without the console's menu.
export default function AdminInvoicePage({
  params,
}: PageProps<"/admin/orders/[id]/invoice">) {
  return <OrderPrintView params={params} kind="invoice" />;
}
