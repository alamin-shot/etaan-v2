import { FlashSaleEditorView } from "@/components/pages/admin-discounts";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("flashSaleTitle");

// One flash sale (plan 24 G): dynamic per request.
export default function AdminFlashSalePage({
  params,
}: PageProps<"/admin/discounts/flash-sales/[id]">) {
  return <FlashSaleEditorView params={params} />;
}
