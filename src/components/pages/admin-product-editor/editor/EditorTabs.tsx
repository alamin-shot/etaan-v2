import { Suspense } from "react";

import { EditorGuide, EditorSteps } from "./guide";
import { Tabs } from "@/components/ui/tabs";
import { EDITOR_SECTIONS_ID } from "@/constants/admin/products";
import { useEditorGuide } from "@/hooks/admin/products/use-editor-guide";
import { fill } from "@/lib/text/fill";
import type { EditorTabsProps } from "@/types/components/pages/admin-product-editor-parts";

// The tabs with their guide: what is still empty, how much on each tab, and the way to the next one
// (D-330). The hidden tabs start up one by one after the shown one, so the page answers sooner.
export function EditorTabs(props: EditorTabsProps) {
  const { tab, tabs, panels, readOnly, isNew, stockEditable, t } = props;
  const guide = useEditorGuide(tab, stockEditable);
  const left = (id: (typeof tabs)[number]) => (readOnly ? 0 : guide.leftOn(id));
  return (
    <>
      {readOnly ? null : <EditorGuide guide={guide} isNew={isNew} t={t} />}
      <div id={EDITOR_SECTIONS_ID} className="scroll-mt-20">
        <Tabs
          label={t.tabs.label}
          value={tab.tab}
          onChange={tab.setTab}
          items={tabs.map((id) => ({
            id,
            label: t.tabs[id],
            note: left(id)
              ? fill(t.guide.left, { count: left(id) })
              : undefined,
            content:
              id === "history" ? (
                <Suspense>{panels[id]}</Suspense>
              ) : (
                <div className="flex flex-col gap-4">
                  <p className="text-sm text-fg-muted">{t.guide.hints[id]}</p>
                  {id === tab.first ? (
                    panels[id]
                  ) : (
                    <Suspense>{panels[id]}</Suspense>
                  )}
                </div>
              ),
          }))}
        />
      </div>
      <EditorSteps tab={tab.tab} tabs={tabs} onGo={guide.go} t={t} />
    </>
  );
}
