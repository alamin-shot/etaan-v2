import { Suspense } from "react";

import { OrdersData } from "./sections/OrdersData";
import { PrivateArea } from "@/components/features/session";
import { Loader } from "@/components/shared/loader";
import { SimplePage } from "@/components/shared/simple-page";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { AccountOrdersViewProps } from "@/types/components/pages/account-orders";

// /account/orders (L9): static frame; the orders are read per request for the signed-in customer.
export async function AccountOrdersView({
  searchParams,
}: AccountOrdersViewProps) {
  const t = await getDictionary("orders");
  return (
    <SimplePage title={t.myOrders}>
      <PrivateArea>
        <Suspense fallback={<Loader variant="section" />}>
          <OrdersData searchParams={searchParams} t={t} />
        </Suspense>
      </PrivateArea>
    </SimplePage>
  );
}
