import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/cn";
import type { SkeletonListProps } from "@/types/components/shared/skeletons";

// Cart placeholder: item rows (thumbnail + text) and a summary box.
export function CartSkeleton({ count = 3, className }: SkeletonListProps) {
  return (
    <div
      aria-hidden="true"
      className={cn("grid gap-8 lg:grid-cols-[1fr_20rem]", className)}
    >
      <ul className="flex flex-col divide-y divide-border">
        {Array.from({ length: count }, (_, i) => (
          <li key={i} className="flex gap-4 py-4">
            <Skeleton className="h-28 w-21 shrink-0" />
            <Skeleton variant="text" lines={3} />
          </li>
        ))}
      </ul>
      <Skeleton className="h-48" />
    </div>
  );
}
