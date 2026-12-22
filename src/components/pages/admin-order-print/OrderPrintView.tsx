import { Suspense } from "react";

import { PrintData } from "./PrintData";
import { Loader } from "@/components/shared/loader";
import type { OrderPrintViewProps } from "@/types/components/pages/admin-order-print";

// A print page: no menu, one A4 sheet and a print button.
export function OrderPrintView(props: OrderPrintViewProps) {
  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-4 p-4 print:max-w-none print:p-0">
      <Suspense fallback={<Loader variant="fullscreen" />}>
        <PrintData {...props} />
      </Suspense>
    </main>
  );
}
