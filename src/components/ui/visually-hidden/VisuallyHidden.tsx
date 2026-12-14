import type { VisuallyHiddenProps } from "@/types/components/ui/visually-hidden";

// Hidden on screen, still read by screen readers.
export function VisuallyHidden({
  children,
  as: Tag = "span",
}: VisuallyHiddenProps) {
  return <Tag className="sr-only">{children}</Tag>;
}
