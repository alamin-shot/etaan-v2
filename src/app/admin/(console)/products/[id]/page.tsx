import { Suspense } from "react";

import { ProductEditorView } from "@/components/pages/admin-product-editor";
import { Skeleton } from "@/components/ui/skeleton";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("productEditTitle");

// Edit a product (plan 17 §1): dynamic per request; the editor streams into this hole.
export default function AdminProductPage({
  params,
}: PageProps<"/admin/products/[id]">) {
  return (
    <Suspense fallback={<Skeleton className="h-96 w-full" />}>
      <ProductEditorView params={params} />
    </Suspense>
  );
}
