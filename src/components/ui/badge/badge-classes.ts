import type { BadgeVariant } from "@/types/components/ui/badge";

export const badgeVariantClasses: Record<BadgeVariant, string> = {
  neutral: "bg-bg-subtle text-fg",
  sale: "bg-sale text-fg-inverse",
  new: "bg-bg-inverse text-fg-inverse",
  "low-stock": "border border-current text-warning",
  "out-of-stock": "bg-bg-subtle text-fg-muted",
  success: "border border-current text-success",
  warning: "border border-current text-warning",
};

export const badgeSizeClasses = {
  sm: "h-5 px-1.5 text-2xs",
  md: "h-6 px-2 text-xs",
} as const;
