import { ProductCardSkeleton } from "./ProductCardSkeleton";
import { cn } from "@/lib/cn";
import type { SkeletonListProps } from "@/types/components/shared/skeletons";

// Product grid placeholder: 2 columns on phones, 3 on tablets, 4 on desktop.
export function ProductGridSkeleton({
  count = 8,
  className,
}: SkeletonListProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4",
        className,
      )}
    >
      {Array.from({ length: count }, (_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}
