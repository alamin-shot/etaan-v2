import type { TabsVariant } from "@/types/components/ui/tabs";

// The row never scrolls vertically (overflow-y hidden) and scrolls sideways only when the tabs do not
// fit, without a visible scrollbar. The baseline is an inset shadow, so the active underline stays
// inside the row instead of overlapping a border below it.
const row =
  "ui-tablist relative flex overflow-x-auto overflow-y-hidden overscroll-x-contain scrollbar-none";

export const tabListClasses: Record<TabsVariant, string> = {
  underline: `${row} gap-6 shadow-[inset_0_-1px_0_var(--color-border)]`,
  pills: `${row} gap-2`,
};

// Active state comes from aria-selected (Tabs) or aria-current (TabLinks).
const active = "aria-selected:font-bold aria-[current=page]:font-bold";
// Focus ring drawn inside the tab, so the row's overflow never clips or grows because of it.
const focus = "focus-visible:-outline-offset-2";

export const tabClasses: Record<TabsVariant, string> = {
  underline: `caps ${focus} flex h-11 shrink-0 items-center border-b-2 border-transparent text-xs text-fg-muted hover:text-fg ${active} aria-selected:border-fg aria-selected:text-fg aria-[current=page]:border-fg aria-[current=page]:text-fg`,
  pills: `caps ${focus} flex h-9 shrink-0 items-center border border-border px-4 text-xs hover:bg-bg-subtle ${active} aria-selected:border-bg-inverse aria-selected:bg-bg-inverse aria-selected:text-fg-inverse aria-[current=page]:border-bg-inverse aria-[current=page]:bg-bg-inverse aria-[current=page]:text-fg-inverse`,
};
