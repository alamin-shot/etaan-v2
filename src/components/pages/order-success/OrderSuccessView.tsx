import { Suspense } from "react";

import { OrderSuccessBody } from "./sections/OrderSuccessBody";
import { Loader } from "@/components/shared/loader";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { OrderSuccessViewProps } from "@/types/components/pages/order-success";

// /order/{id}/success (L8; the sign-in prompt and tracking join in L9). Only reads the order, so
// it is safe to reload (§18.6).
export async function OrderSuccessView({ params }: OrderSuccessViewProps) {
  const t = await getDictionary("orders");
  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6 px-gutter pt-8 pb-section">
      <Suspense fallback={<Loader variant="section" />}>
        <OrderSuccessBody params={params} t={t} />
      </Suspense>
    </div>
  );
}
