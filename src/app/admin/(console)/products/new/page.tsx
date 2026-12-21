import { Suspense } from "react";

import {
  EditorSkeleton,
  ProductEditorView,
} from "@/components/pages/admin-product-editor";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("productNewTitle");

// New product (plan 17 §1): dynamic per request; the editor streams into this hole.
export default function AdminNewProductPage() {
  return (
    <Suspense fallback={<EditorSkeleton />}>
      <ProductEditorView />
    </Suspense>
  );
}
