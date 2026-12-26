import { PayoutNewView } from "@/components/pages/admin-billing";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("payoutNewTitle");

// Records a courier's payout (plan 25 K): dynamic per request.
export default function AdminPayoutNewPage({
  searchParams,
}: PageProps<"/admin/billing/payouts/new">) {
  return <PayoutNewView searchParams={searchParams} />;
}
