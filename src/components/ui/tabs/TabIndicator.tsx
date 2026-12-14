"use client";

import { useTabIndicator } from "@/hooks/common/use-tab-indicator";
import type { TabIndicatorProps } from "@/types/components/ui/tabs";

// The underline that slides between tabs (D-206). Until it is placed, each tab's own border shows,
// so the server HTML already marks the current tab.
export function TabIndicator({ value }: TabIndicatorProps) {
  const ref = useTabIndicator(value);
  return <span ref={ref} aria-hidden="true" className="ui-tab-indicator" />;
}
