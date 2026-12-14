import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/cn";
import type { SkeletonListProps } from "@/types/components/shared/skeletons";

// Generic list placeholder (orders, addresses, admin tables).
export function ListSkeleton({ count = 5, className }: SkeletonListProps) {
  return (
    <ul aria-hidden="true" className={cn("flex flex-col gap-4", className)}>
      {Array.from({ length: count }, (_, i) => (
        <li key={i}>
          <Skeleton variant="text" lines={2} />
        </li>
      ))}
    </ul>
  );
}
