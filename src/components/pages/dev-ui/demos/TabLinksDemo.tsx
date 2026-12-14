"use client";

import { useSearchParams } from "next/navigation";

import { TabLinks, TabLinksPanel } from "@/components/ui/tabs";
import type { PreviewMoreProps } from "@/types/components/pages/dev-ui";

// URL version: ?tab= holds the current tab (§13.1); the row stays mounted, so the underline slides.
export function TabLinksDemo({ more, locale }: PreviewMoreProps) {
  const current = Number(useSearchParams().get("tab") ?? 0);
  const index = current >= 0 && current < more.tabs.length ? current : 0;
  const items = more.tabs.map((label, i) => ({
    id: `l${i}`,
    label,
    href: `/${locale}/dev/ui?tab=${i}` as const,
  }));
  return (
    <div className="w-full">
      <TabLinks label={more.tabsLabel} items={items} value={`l${index}`} />
      <TabLinksPanel index={index} className="pt-4">
        <p>{more.tabTexts[index]}</p>
        {index === 1 ? <p>{more.tabTexts[2]}</p> : null}
      </TabLinksPanel>
    </div>
  );
}
