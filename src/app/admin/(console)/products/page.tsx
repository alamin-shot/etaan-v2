import { Suspense } from "react";

import { ProductsView } from "@/components/pages/admin-products";
import { Skeleton } from "@/components/ui/skeleton";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("productsTitle");

// Products list (plan 17 §1): dynamic per request; the list streams into this hole.
export default function AdminProductsPage({
  searchParams,
}: PageProps<"/admin/products">) {
  return (
    <Suspense fallback={<Skeleton className="h-96 w-full" />}>
      <ProductsView searchParams={searchParams} />
    </Suspense>
  );
}
