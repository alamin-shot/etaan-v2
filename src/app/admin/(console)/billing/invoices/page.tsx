import { InvoicesView } from "@/components/pages/admin-billing";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("invoiceListTitle");

// Every invoice (plan 25 K): dynamic per request.
export default function AdminInvoicesPage({
  searchParams,
}: PageProps<"/admin/billing/invoices">) {
  return <InvoicesView searchParams={searchParams} />;
}
