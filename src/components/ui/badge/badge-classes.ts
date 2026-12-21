import type { BadgeVariant } from "@/types/components/ui/badge";

const pill =
  "gap-1.5 border before:size-1.5 before:rounded-full before:bg-current before:content-['']";

export const badgeVariantClasses: Record<BadgeVariant, string> = {
  neutral: "bg-bg-subtle text-fg",
  sale: "bg-sale text-fg-inverse",
  new: "bg-primary text-on-primary",
  "low-stock": "border border-current text-warning",
  "out-of-stock": "bg-bg-subtle text-fg-muted",
  success: "border border-current text-success",
  warning: "border border-current text-warning",
  // Tinted with a dot (admin status, plan 20).
  "pill-success": `${pill} border-success/30 bg-success/12 text-success`,
  "pill-warning": `${pill} border-warning/30 bg-warning/12 text-warning`,
  "pill-neutral": `${pill} border-border bg-bg-subtle text-fg-muted`,
};

export const badgeSizeClasses = {
  sm: "h-5 px-1.5 text-2xs",
  md: "h-6 px-2 text-xs",
} as const;
