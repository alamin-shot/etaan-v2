"use client";

import { useAutoHeight } from "@/hooks/common/use-auto-height";
import { useSlideDirection } from "@/hooks/common/use-slide-direction";
import type { TabLinksPanelProps } from "@/types/components/ui/tabs";

// Content area for TabLinks (URL tabs): when the URL's tab changes, the new content slides in from
// the side of the change and the height animates (D-206). The key restarts the slide.
export function TabLinksPanel({
  index,
  children,
  className,
}: TabLinksPanelProps) {
  const direction = useSlideDirection(index);
  const containerRef = useAutoHeight(index);

  return (
    <div
      ref={containerRef}
      data-direction={direction}
      className="ui-tab-panels"
    >
      <div
        key={index}
        data-active=""
        className={`ui-tab-panel ${className ?? ""}`}
      >
        {children}
      </div>
    </div>
  );
}
