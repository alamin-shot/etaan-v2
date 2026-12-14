"use client";

import { Suspense, useState } from "react";

import { TabLinksDemo } from "./TabLinksDemo";
import { PreviewRow } from "@/components/pages/dev-ui/PreviewRow";
import { Tabs } from "@/components/ui/tabs";
import type { PreviewMoreProps } from "@/types/components/pages/dev-ui";

// Dev-only demo leaf: holds the active tab (in the shop, tabs that change the view use the URL).
export function TabsDemo({ more, locale }: PreviewMoreProps) {
  const [value, setValue] = useState("t0");
  const items = more.tabs.map((label, i) => ({
    id: `t${i}`,
    label,
    // Panels of different heights show the height animation.
    content: (
      <div className="flex flex-col gap-2">
        {more.tabTexts.slice(0, i + 1).map((text) => (
          <p key={text}>{text}</p>
        ))}
      </div>
    ),
  }));
  return (
    <>
      <PreviewRow label='variant="underline"'>
        <Tabs
          label={more.tabsLabel}
          items={items}
          value={value}
          onChange={setValue}
        />
      </PreviewRow>
      <PreviewRow label='variant="pills"'>
        <Tabs
          label={more.tabsLabel}
          items={items}
          value={value}
          onChange={setValue}
          variant="pills"
        />
      </PreviewRow>
      <PreviewRow label="TabLinks + TabLinksPanel (?tab=)">
        <Suspense fallback={null}>
          <TabLinksDemo more={more} locale={locale} />
        </Suspense>
      </PreviewRow>
    </>
  );
}
