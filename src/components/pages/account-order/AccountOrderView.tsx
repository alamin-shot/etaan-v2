import { Suspense } from "react";

import { OrderData } from "./sections/OrderData";
import { PrivateArea } from "@/components/features/session";
import { Loader } from "@/components/shared/loader";
import { SimplePage } from "@/components/shared/simple-page";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { AccountOrderViewProps } from "@/types/components/pages/account-orders";

// /account/orders/{id} (L9): static frame; the order is read per request for the customer.
export async function AccountOrderView({ params }: AccountOrderViewProps) {
  const t = await getDictionary("orders");
  return (
    <SimplePage title={t.yourOrder}>
      <PrivateArea>
        <div className="flex max-w-2xl flex-col gap-6">
          <Suspense fallback={<Loader variant="section" />}>
            <OrderData params={params} t={t} />
          </Suspense>
        </div>
      </PrivateArea>
    </SimplePage>
  );
}
