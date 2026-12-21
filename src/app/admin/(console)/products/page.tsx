import { ProductsView } from "@/components/pages/admin-products";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("productsTitle");

// Products list (plan 17 §1): dynamic per request; the list streams into its own hole.
export default function AdminProductsPage({
  searchParams,
}: PageProps<"/admin/products">) {
  return <ProductsView searchParams={searchParams} />;
}
