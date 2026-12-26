import { Suspense } from "react";

import { Loader } from "@/components/shared/loader";
import type { PrintPageProps } from "@/types/components/shared/admin-print";

// A print page: no menu, A4 sheets and a print button. On paper it is a plain block, so sheets can
// start on new pages.
export function PrintPage({ children }: PrintPageProps) {
  return (
    <main className="mx-auto flex min-h-dvh max-w-3xl flex-col gap-4 p-4 print:block print:min-h-0 print:max-w-none print:p-0">
      <Suspense fallback={<Loader variant="fullscreen" />}>{children}</Suspense>
    </main>
  );
}
