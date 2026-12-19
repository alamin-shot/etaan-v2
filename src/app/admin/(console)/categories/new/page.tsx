import { Suspense } from "react";

import { CategoryEditorView } from "@/components/pages/admin-category-editor";
import { Skeleton } from "@/components/ui/skeleton";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("categoryNewTitle");

// New category (L3): dynamic per request; the form streams into this hole.
export default function AdminNewCategoryPage() {
  return (
    <Suspense fallback={<Skeleton className="h-96 w-full" />}>
      <CategoryEditorView />
    </Suspense>
  );
}
