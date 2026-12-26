import { StockCountView } from "@/components/pages/admin-stock";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("stockCountTitle");

// The count sheet (plan 25 M): dynamic per request.
export default function AdminStockCountPage() {
  return <StockCountView />;
}
