import type { CardPadding, CardVariant } from "@/types/components/ui/card";

export const cardVariantClasses: Record<CardVariant, string> = {
  plain: "bg-bg",
  outlined: "border border-border bg-bg",
  elevated: "bg-bg shadow-lg",
};

export const cardPaddingClasses: Record<CardPadding, string> = {
  none: "",
  sm: "p-3",
  md: "p-5",
  lg: "p-8",
};
