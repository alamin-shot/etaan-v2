import { Suspense } from "react";

import {
  EditorSkeleton,
  ProductEditorView,
} from "@/components/pages/admin-product-editor";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("productEditTitle");

// Edit a product (plan 17 §1): dynamic per request; the editor streams into this hole.
export default function AdminProductPage({
  params,
}: PageProps<"/admin/products/[id]">) {
  return (
    <Suspense fallback={<EditorSkeleton />}>
      <ProductEditorView params={params} />
    </Suspense>
  );
}
