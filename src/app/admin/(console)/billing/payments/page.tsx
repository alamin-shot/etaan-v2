import { PaymentsView } from "@/components/pages/admin-billing";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("paymentsTitle");

// Every payment (plan 25 K): dynamic per request.
export default function AdminPaymentsPage({
  searchParams,
}: PageProps<"/admin/billing/payments">) {
  return <PaymentsView searchParams={searchParams} />;
}
