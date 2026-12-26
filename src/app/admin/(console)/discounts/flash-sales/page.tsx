import { FlashSalesView } from "@/components/pages/admin-discounts";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("flashSalesTitle");

// Flash sales (plan 24 G): dynamic per request.
export default function AdminFlashSalesPage({
  searchParams,
}: PageProps<"/admin/discounts/flash-sales">) {
  return <FlashSalesView searchParams={searchParams} />;
}
