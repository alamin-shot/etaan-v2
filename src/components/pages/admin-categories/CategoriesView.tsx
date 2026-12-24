import { Suspense } from "react";

import { CategoriesData } from "./CategoriesData";
import { NewCategoryButton } from "./NewCategoryButton";
import { PageHeader } from "@/components/shared/admin";
import { Skeleton } from "@/components/ui/skeleton";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { CategoriesViewProps } from "@/types/components/pages/admin-categories";

// Categories (L3, D-268): the heading paints with the shell; the button (role) and the tree
// stream into their own holes (D-274).
export async function CategoriesView({ searchParams }: CategoriesViewProps) {
  const { categories: c } = await getDictionary("admin");
  return (
    <div className="flex flex-col gap-6">
      <PageHeader title={c.heading} description={c.summary}>
        <Suspense fallback={<Skeleton className="h-11 w-40 rounded-control" />}>
          <NewCategoryButton />
        </Suspense>
      </PageHeader>
      <Suspense fallback={<Skeleton className="h-96 rounded-card" />}>
        <CategoriesData searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
