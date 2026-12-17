import { Suspense } from "react";

import { OverviewView } from "@/components/pages/admin-overview";
import { Skeleton } from "@/components/ui/skeleton";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("overviewTitle");

// Overview (plan 16 §2): dynamic per request; the numbers stream into this hole.
export default function AdminOverviewPage({
  searchParams,
}: PageProps<"/admin">) {
  return (
    <Suspense fallback={<Skeleton className="h-96 w-full" />}>
      <OverviewView searchParams={searchParams} />
    </Suspense>
  );
}
