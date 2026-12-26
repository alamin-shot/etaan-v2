import { DiscountEditorView } from "@/components/pages/admin-discounts";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("discountTitle");

// One discount code (plan 24 G): dynamic per request.
export default function AdminDiscountPage({
  params,
}: PageProps<"/admin/discounts/[id]">) {
  return <DiscountEditorView params={params} />;
}
