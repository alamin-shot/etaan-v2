import { PurchaseView } from "@/components/pages/admin-purchases";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("purchaseTitle");

// One purchase (plan 25 M): dynamic per request.
export default function AdminPurchasePage({
  params,
}: PageProps<"/admin/purchases/[id]">) {
  return <PurchaseView params={params} />;
}
