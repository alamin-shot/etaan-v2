import { badgeSizeClasses, badgeVariantClasses } from "./badge-classes";
import { cn } from "@/lib/cn";
import type { BadgeProps } from "@/types/components/ui/badge";

export function Badge({
  variant = "neutral",
  size = "md",
  children,
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-badge font-medium caps whitespace-nowrap",
        badgeSizeClasses[size],
        badgeVariantClasses[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
