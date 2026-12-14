import { cardPaddingClasses, cardVariantClasses } from "./card-classes";
import { cn } from "@/lib/cn";
import type { CardProps } from "@/types/components/ui/card";

// Square base surface (D-183); ProductCard and others build on it.
export function Card({
  variant = "plain",
  padding = "md",
  as: Tag = "div",
  children,
  className,
}: CardProps) {
  return (
    <Tag
      className={cn(
        cardVariantClasses[variant],
        cardPaddingClasses[padding],
        className,
      )}
    >
      {children}
    </Tag>
  );
}
