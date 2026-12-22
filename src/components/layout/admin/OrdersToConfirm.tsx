import { Suspense } from "react";

import { OrdersToConfirmCount } from "./OrdersToConfirmCount";
import type { AdminTextProps } from "@/types/components/layout/admin";

// The count next to "Orders": it streams in, so the menu never waits for it.
export function OrdersToConfirm({ t }: AdminTextProps) {
  return (
    <Suspense fallback={null}>
      <OrdersToConfirmCount t={t} />
    </Suspense>
  );
}
