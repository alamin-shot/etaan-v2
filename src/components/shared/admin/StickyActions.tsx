import type { StickyActionsProps } from "@/types/components/shared/admin-panel";

// The save bar of an editor: stays at the bottom of the screen while the form scrolls.
export function StickyActions({ children }: StickyActionsProps) {
  return (
    <div className="sticky bottom-4 z-10 flex flex-wrap items-center gap-3 rounded-card border border-border-strong bg-bg p-3 shadow-lg">
      {children}
    </div>
  );
}
