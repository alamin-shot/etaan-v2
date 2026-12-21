import { cn } from "@/lib/cn";
import type { SkeletonProps } from "@/types/components/ui/skeleton";

const base =
  "block rounded-control bg-bg-subtle animate-skeleton motion-reduce:animate-none";

// Placeholder shape while content loads; decorative, so hidden from screen readers.
export function Skeleton({
  variant = "rect",
  lines = 1,
  className,
}: SkeletonProps) {
  if (variant === "text") {
    return (
      <span
        aria-hidden="true"
        className={cn("flex w-full flex-col gap-2", className)}
      >
        {Array.from({ length: lines }, (_, i) => (
          <span
            key={i}
            className={cn(
              base,
              "h-[1em]",
              i === lines - 1 && lines > 1 ? "w-3/5" : "w-full",
            )}
          />
        ))}
      </span>
    );
  }

  return (
    <span
      aria-hidden="true"
      className={cn(
        base,
        variant === "circle" ? "size-10 rounded-full" : "h-24 w-full",
        className,
      )}
    />
  );
}
