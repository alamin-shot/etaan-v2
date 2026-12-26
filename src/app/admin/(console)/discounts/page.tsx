import { DiscountsView } from "@/components/pages/admin-discounts";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("discountsTitle");

// Discount codes (plan 24 G): dynamic per request.
export default function AdminDiscountsPage({
  searchParams,
}: PageProps<"/admin/discounts">) {
  return <DiscountsView searchParams={searchParams} />;
}
