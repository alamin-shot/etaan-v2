import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/cn";
import type { SkeletonOnlyProps } from "@/types/components/shared/skeletons";

// Product page placeholder: gallery left, details right (stacked on phones).
export function ProductDetailSkeleton({ className }: SkeletonOnlyProps) {
  return (
    <div
      aria-hidden="true"
      className={cn("grid gap-8 md:grid-cols-2", className)}
    >
      <Skeleton className="aspect-3/4 h-auto" />
      <div className="flex flex-col gap-6">
        <Skeleton variant="text" lines={2} />
        <Skeleton className="h-8 w-32" />
        <Skeleton className="h-11 w-full" />
        <Skeleton className="h-12 w-full" />
        <Skeleton variant="text" lines={4} />
      </div>
    </div>
  );
}
