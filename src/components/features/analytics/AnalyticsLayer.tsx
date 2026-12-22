import { Suspense } from "react";

import { ConsentArea } from "./ConsentArea";
import { PageTracker } from "./PageTracker";
import { GA_ID } from "@/config/analytics";
import { getDictionary } from "@/lib/i18n/get-dictionary";

// Statistics for every shop page (never the admin): nothing at all without a Google Analytics ID.
export async function AnalyticsLayer() {
  if (!GA_ID) return null;
  return (
    <>
      <Suspense fallback={null}>
        <PageTracker />
      </Suspense>
      <ConsentArea t={await getDictionary("consent")} />
    </>
  );
}
