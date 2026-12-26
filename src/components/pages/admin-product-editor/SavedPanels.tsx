import { Suspense } from "react";

import { ProductCost } from "./cost/ProductCost";
import { TaskPanel } from "@/components/shared/admin/tasks";
import { Skeleton } from "@/components/ui/skeleton";
import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import type { SavedPanelsProps } from "@/types/components/pages/admin-product-page";

// Under the editor of a saved product: what it costs the shop, and the tasks about it.
export function SavedPanels({
  product: { id, price },
  permissions,
  admin,
}: SavedPanelsProps) {
  const showCost =
    isModuleOn("purchasing") && permissions.includes("products.cost");
  return (
    <div className="grid items-start gap-5 xl:grid-cols-2">
      {showCost ? (
        <Suspense fallback={<Skeleton className="h-48 rounded-card" />}>
          <ProductCost productId={id} price={price} />
        </Suspense>
      ) : null}
      <Suspense>
        <TaskPanel about={{ kind: "products", id }} admin={admin} />
      </Suspense>
    </div>
  );
}
