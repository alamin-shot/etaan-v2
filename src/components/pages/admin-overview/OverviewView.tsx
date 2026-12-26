import { Suspense } from "react";

import { OverviewData } from "./OverviewData";
import { OverviewSkeleton } from "./OverviewSkeleton";
import { OverviewRange } from "./range/OverviewRange";
import { NeedsAttention } from "./sections/attention/NeedsAttention";
import { FirstSteps } from "./start/FirstSteps";
import { PageHeader } from "@/components/shared/admin";
import { Skeleton } from "@/components/ui/skeleton";
import { isDemoEnabled } from "@/lib/demo/is-demo-enabled";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { OverviewViewProps } from "@/types/components/pages/admin-overview";

// The overview (plan 16 §6): the heading paints with the shell; the date range (URL) and the
// numbers stream into their own holes. React holds a streamed hole back for about 300 ms after
// the first paint, so nothing that is ready earlier belongs inside one.
export async function OverviewView({ searchParams }: OverviewViewProps) {
  const t = await getDictionary("admin");
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title={t.overview.heading}
        description={isDemoEnabled() ? t.overview.mockNotice : undefined}
      >
        <Suspense
          fallback={<Skeleton className="h-12.5 w-80 rounded-control" />}
        >
          <OverviewRange searchParams={searchParams} />
        </Suspense>
      </PageHeader>
      <Suspense fallback={<Skeleton className="h-52 rounded-card sm:h-22" />}>
        <NeedsAttention />
      </Suspense>
      <Suspense fallback={<OverviewSkeleton />}>
        <OverviewData searchParams={searchParams} />
      </Suspense>
      <Suspense>
        <FirstSteps />
      </Suspense>
    </div>
  );
}
