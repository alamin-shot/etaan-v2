import { Suspense } from "react";

import { CheckoutBody } from "./sections/CheckoutBody";
import { CheckoutSteps } from "./sections/CheckoutSteps";
import { Loader } from "@/components/shared/loader";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { CheckoutViewProps } from "@/types/components/pages/checkout";

// /checkout/{address|payment|review} (L7–L8): a static frame with the h1 and the steps; the
// checkout itself is read per request on the server.
export async function CheckoutView({ step, searchParams }: CheckoutViewProps) {
  const t = await getDictionary("checkout");
  return (
    <div className="mx-auto flex max-w-page flex-col gap-6 px-gutter pt-8 pb-section">
      <h1 className="text-2xl font-bold caps">{t.title}</h1>
      <CheckoutSteps current={step} t={t} />
      <Suspense fallback={<Loader variant="section" />}>
        <CheckoutBody step={step} searchParams={searchParams} t={t} />
      </Suspense>
    </div>
  );
}
