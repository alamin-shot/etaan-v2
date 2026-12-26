import { Skeleton } from "@/components/ui/skeleton";
import type { ListSkeletonProps } from "@/types/components/shared/admin-list";

// An admin list's shape while it loads: four counts or tabs, filters, table.
export function ListSkeleton({ top = "cards" }: ListSkeletonProps) {
  return (
    <>
      {top === "tabs" ? (
        <Skeleton className="h-11 rounded-control" />
      ) : (
        <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
          {Array.from({ length: 4 }, (_, index) => (
            <Skeleton key={index} className="h-29 rounded-card" />
          ))}
        </div>
      )}
      <Skeleton className="h-20 rounded-card" />
      <Skeleton className="h-96 rounded-card" />
    </>
  );
}
