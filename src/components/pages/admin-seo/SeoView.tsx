import { Suspense } from "react";

import { SeoPagesData } from "./SeoPagesData";
import { SitemapStatus } from "./SitemapStatus";
import { PageHeader } from "@/components/shared/admin";
import { Skeleton } from "@/components/ui/skeleton";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { SeoViewProps } from "@/types/components/pages/admin-seo";

// SEO (L4, D-278): the heading paints with the shell; the status card and the pages stream in.
export async function SeoView({ searchParams }: SeoViewProps) {
  const { seo } = await getDictionary("admin");
  return (
    <div className="flex flex-col gap-6">
      <PageHeader title={seo.heading} description={seo.summary} />
      <Suspense fallback={<Skeleton className="h-52 rounded-card" />}>
        <SitemapStatus />
      </Suspense>
      <Suspense fallback={<Skeleton className="h-96 rounded-card" />}>
        <SeoPagesData searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
