import { Star } from "./Star";
import { cn } from "@/lib/cn";
import type { RatingDisplayProps } from "@/types/components/ui/rating";

// Read-only stars; screen readers get `label` only (D-040: shown only with real review data).
export function RatingDisplay({
  value,
  max = 5,
  label,
  size = 16,
  className,
}: RatingDisplayProps) {
  const rounded = Math.round(value * 2) / 2;

  return (
    <span
      role="img"
      aria-label={label}
      className={cn("inline-flex gap-0.5 text-fg", className)}
    >
      {Array.from({ length: max }, (_, i) => {
        const fill =
          rounded >= i + 1 ? "full" : rounded >= i + 0.5 ? "half" : "empty";
        return <Star key={i} fill={fill} size={size} />;
      })}
    </span>
  );
}
