import { LabelsPrintView } from "@/components/pages/admin-order-print";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("orderLabelsTitle");

// Parcel labels, 10 × 15 cm (plan 25 L): dynamic per request.
export default function AdminLabelsPrintPage({
  searchParams,
}: PageProps<"/admin/orders/labels">) {
  return <LabelsPrintView searchParams={searchParams} />;
}
