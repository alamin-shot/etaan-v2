import { OrderPrintView } from "@/components/pages/admin-order-print";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("packingSlipTitle");

// A4 print page (L11): dynamic per request, without the console's menu.
export default function AdminPackingSlipPage({
  params,
}: PageProps<"/admin/orders/[id]/packing-slip">) {
  return <OrderPrintView params={params} kind="packing-slip" />;
}
