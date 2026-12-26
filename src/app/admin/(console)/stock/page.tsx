import { StockView } from "@/components/pages/admin-stock";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("stockTitle");

// Stock over all products (plan 24 C): dynamic per request.
export default function AdminStockPage({
  searchParams,
}: PageProps<"/admin/stock">) {
  return <StockView searchParams={searchParams} />;
}
