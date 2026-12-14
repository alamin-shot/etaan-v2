"use client";

import { Tabs } from "@/components/ui/tabs";
import { useSelectedTab } from "@/hooks/common/use-selected-tab";
import type { RailTabsProps } from "@/types/components/shared/content-sections";

// Client edge of a tabbed rail: only the selected tab is in view; every tab's cards are already in
// the server HTML (crawlable, no fetch on switch).
export function RailTabs({ label, items }: RailTabsProps) {
  const { selected, select } = useSelectedTab(items[0]?.id ?? "");
  return (
    <Tabs label={label} items={items} value={selected} onChange={select} />
  );
}
