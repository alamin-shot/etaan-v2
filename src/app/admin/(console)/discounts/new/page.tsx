import { DiscountEditorView } from "@/components/pages/admin-discounts";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("discountNewTitle");

// A new discount code (plan 24 G): dynamic per request.
export default function AdminDiscountNewPage() {
  return <DiscountEditorView />;
}
