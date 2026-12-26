import { PurchasesView } from "@/components/pages/admin-purchases";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("purchasesTitle");

// What the shop bought (plan 25 M): dynamic per request.
export default function AdminPurchasesPage({
  searchParams,
}: PageProps<"/admin/purchases">) {
  return <PurchasesView searchParams={searchParams} />;
}
