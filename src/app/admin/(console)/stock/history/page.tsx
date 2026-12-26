import { StockHistoryView } from "@/components/pages/admin-stock";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("stockHistoryTitle");

// Every stock change (plan 25 M): dynamic per request.
export default function AdminStockHistoryPage({
  searchParams,
}: PageProps<"/admin/stock/history">) {
  return <StockHistoryView searchParams={searchParams} />;
}
