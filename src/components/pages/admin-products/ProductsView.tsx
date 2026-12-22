import { Suspense } from "react";

import { ProductsActions } from "./header/ProductsActions";
import { ProductsData } from "./ProductsData";
import { PageHeader } from "@/components/shared/admin";
import { ListSkeleton } from "@/components/shared/admin/list";
import { Skeleton } from "@/components/ui/skeleton";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { ProductsViewProps } from "@/types/components/pages/admin-products";

// The products list (plan 17 §1): the heading paints with the shell; buttons (role) and the list
// (URL) stream into their own holes, like the overview (D-274).
export async function ProductsView({ searchParams }: ProductsViewProps) {
  const t = await getDictionary("admin");
  return (
    <div className="flex flex-col gap-6">
      <PageHeader title={t.products.heading} description={t.products.subtitle}>
        <Suspense fallback={<Skeleton className="h-11 w-56 rounded-control" />}>
          <ProductsActions searchParams={searchParams} />
        </Suspense>
      </PageHeader>
      <Suspense fallback={<ListSkeleton />}>
        <ProductsData searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
