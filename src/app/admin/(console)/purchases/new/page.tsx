import { PurchaseNewView } from "@/components/pages/admin-purchases";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("purchaseNewTitle");

// A new purchase (plan 25 M): dynamic per request.
export default function AdminPurchaseNewPage({
  searchParams,
}: PageProps<"/admin/purchases/new">) {
  return <PurchaseNewView searchParams={searchParams} />;
}
