import { Suspense } from "react";

import { CategoriesView } from "@/components/pages/admin-categories";
import { Skeleton } from "@/components/ui/skeleton";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("categoriesTitle");

// Categories (L3): dynamic per request; the list streams into this hole.
export default function AdminCategoriesPage() {
  return (
    <Suspense fallback={<Skeleton className="h-96 w-full" />}>
      <CategoriesView />
    </Suspense>
  );
}
