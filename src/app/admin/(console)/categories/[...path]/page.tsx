import { Suspense } from "react";

import { CategoryEditorView } from "@/components/pages/admin-category-editor";
import { Skeleton } from "@/components/ui/skeleton";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("categoryEditTitle");

// Edit a category (L3): dynamic per request; the form streams into this hole.
export default function AdminCategoryPage({
  params,
}: PageProps<"/admin/categories/[...path]">) {
  return (
    <Suspense fallback={<Skeleton className="h-96 w-full" />}>
      <CategoryEditorView params={params} />
    </Suspense>
  );
}
