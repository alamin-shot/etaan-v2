"use client";

import { useHideOnScroll } from "@/hooks/common/use-hide-on-scroll";
import { useSiteMenu } from "@/hooks/navigation/use-site-menu";
import type { HeaderScrollProps } from "@/types/components/layout/navigation";

// Sticky header shell: slides up on scroll down, back on scroll up (transform only, no CLS).
// Stays visible while the menu is open and whenever keyboard focus enters it.
export function HeaderScroll({ children }: HeaderScrollProps) {
  const { open } = useSiteMenu();
  const { hidden, reveal } = useHideOnScroll(open);

  return (
    <header
      data-hidden={hidden || undefined}
      onFocus={reveal}
      className="sticky top-0 z-(--z-sticky) border-b border-border bg-bg transition-transform duration-(--duration-slow) ease-(--ease-out) data-hidden:-translate-y-full"
    >
      {children}
    </header>
  );
}
