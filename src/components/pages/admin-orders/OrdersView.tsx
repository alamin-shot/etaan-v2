import { Suspense } from "react";

import { OrdersActions } from "./OrdersActions";
import { OrdersData } from "./OrdersData";
import { ModulePage } from "@/components/shared/admin";
import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { OrdersViewProps } from "@/types/components/pages/admin-orders";

// The orders list (plan 22 §4.7): the heading paints with the shell; the list (URL) streams in.
export async function OrdersView({ searchParams }: OrdersViewProps) {
  const t = await getDictionary("admin");
  return (
    <ModulePage
      title={t.orders.heading}
      description={t.orders.subtitle}
      actions={
        isModuleOn("orderDesk") ? (
          <Suspense>
            <OrdersActions searchParams={searchParams} />
          </Suspense>
        ) : null
      }
    >
      <OrdersData searchParams={searchParams} />
    </ModulePage>
  );
}
