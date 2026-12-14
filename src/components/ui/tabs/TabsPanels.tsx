"use client";

import { useAutoHeight } from "@/hooks/common/use-auto-height";
import { useSlideDirection } from "@/hooks/common/use-slide-direction";
import type { TabsPanelsProps } from "@/types/components/ui/tabs";

// All panels stay in the HTML (aria-controls targets); the shown one slides in from the side of the
// change with a fade, and the container animates its height (D-206).
export function TabsPanels({ items, value, baseId }: TabsPanelsProps) {
  const index = items.findIndex((item) => item.id === value);
  const direction = useSlideDirection(index);
  const containerRef = useAutoHeight(value);

  return (
    <div
      ref={containerRef}
      data-direction={direction}
      className="ui-tab-panels"
    >
      {items.map((item) => (
        <div
          key={item.id}
          id={`${baseId}-panel-${item.id}`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${item.id}`}
          hidden={item.id !== value}
          data-active={item.id === value ? "" : undefined}
          tabIndex={0}
          className="ui-tab-panel pt-4 focus-visible:-outline-offset-2"
        >
          {item.content}
        </div>
      ))}
    </div>
  );
}
