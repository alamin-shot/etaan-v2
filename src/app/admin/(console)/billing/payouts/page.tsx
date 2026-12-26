import { PayoutsView } from "@/components/pages/admin-billing";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("payoutsTitle");

// What couriers paid (plan 25 K): dynamic per request.
export default function AdminPayoutsPage({
  searchParams,
}: PageProps<"/admin/billing/payouts">) {
  return <PayoutsView searchParams={searchParams} />;
}
