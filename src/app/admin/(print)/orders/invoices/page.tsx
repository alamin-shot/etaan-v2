import { OrdersPrintView } from "@/components/pages/admin-order-print";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("invoicesTitle");

// Invoices of several orders (plan 25 K): dynamic per request, without the console's menu.
export default function AdminInvoicesPage({
  searchParams,
}: PageProps<"/admin/orders/invoices">) {
  return <OrdersPrintView searchParams={searchParams} kind="invoice" />;
}
