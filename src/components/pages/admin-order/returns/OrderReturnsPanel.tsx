import { Suspense } from "react";

import { OrderReturns } from "./OrderReturns";
import { Panel } from "@/components/shared/admin";
import { Skeleton } from "@/components/ui/skeleton";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { OrderReturnsProps } from "@/types/components/pages/admin-order-returns";

// Returns of a delivered order (BACKEND-ADMIN §6); they stream in on their own.
export async function OrderReturnsPanel(props: OrderReturnsProps) {
  const { order: t } = await getDictionary("adminReturns");
  return (
    <Panel id="order-returns" title={t.heading}>
      <div className="p-5">
        <Suspense fallback={<Skeleton className="h-24" />}>
          <OrderReturns {...props} />
        </Suspense>
      </div>
    </Panel>
  );
}
