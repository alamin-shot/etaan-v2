import { PayoutView } from "@/components/pages/admin-billing";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("payoutTitle");

// One payout (plan 25 K): dynamic per request.
export default function AdminPayoutPage({
  params,
}: PageProps<"/admin/billing/payouts/[id]">) {
  return <PayoutView params={params} />;
}
