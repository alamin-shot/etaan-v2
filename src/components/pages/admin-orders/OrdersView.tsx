import { Suspense } from "react";

import { OrdersData } from "./OrdersData";
import { PageHeader } from "@/components/shared/admin";
import { ListSkeleton } from "@/components/shared/admin/list";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { OrdersViewProps } from "@/types/components/pages/admin-orders";

// The orders list (plan 22 §4.7): the heading paints with the shell; the list (URL) streams in.
export async function OrdersView({ searchParams }: OrdersViewProps) {
  const t = await getDictionary("admin");
  return (
    <div className="flex flex-col gap-6">
      <PageHeader title={t.orders.heading} description={t.orders.subtitle} />
      <Suspense fallback={<ListSkeleton />}>
        <OrdersData searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
