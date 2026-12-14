import type { ChildrenProps } from "@/types/components/ui/shared";

// The icon is decorative: the button/link is named by its aria-label.
export function IconButtonGlyph({ children }: ChildrenProps) {
  return (
    <span aria-hidden="true" className="inline-flex">
      {children}
    </span>
  );
}
