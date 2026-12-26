import { FlashSaleEditorView } from "@/components/pages/admin-discounts";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("flashSaleNewTitle");

// A new flash sale (plan 24 G): dynamic per request.
export default function AdminFlashSaleNewPage() {
  return <FlashSaleEditorView />;
}
