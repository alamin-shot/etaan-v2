import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/cn";
import type { SkeletonOnlyProps } from "@/types/components/shared/skeletons";

// Same box as a product card (4:5 image + name + price), so nothing shifts when it loads.
export function ProductCardSkeleton({ className }: SkeletonOnlyProps) {
  return (
    <div className={cn("flex flex-col gap-3", className)}>
      <Skeleton className="aspect-4/5 h-auto" />
      <Skeleton variant="text" lines={2} />
    </div>
  );
}
