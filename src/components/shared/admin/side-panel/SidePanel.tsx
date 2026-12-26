"use client";

import { Drawer } from "@/components/ui/drawer";
import { Icon } from "@/components/ui/icon";
import { IconButton } from "@/components/ui/icon-button";
import { usePanel } from "@/hooks/admin/common/use-panel";
import { cn } from "@/lib/cn";
import type { SidePanelProps } from "@/types/components/shared/admin-side-panel";

// A quick view beside the list (plan 26 A): J and K, or the arrows, go to the next row.
export function SidePanel({ title, ids, t, children }: SidePanelProps) {
  const { id, pending, close, next, previous } = usePanel(ids);
  const step = { size: "sm", variant: "outline" } as const;
  return (
    <Drawer
      open={id !== null && Boolean(children)}
      onClose={close}
      title={title}
      closeLabel={t.close}
      footer={
        <div className="flex justify-between">
          <IconButton
            label={t.previous}
            icon={<Icon name="chevron-up" />}
            aria-keyshortcuts="k"
            disabled={!previous}
            onClick={previous}
            {...step}
          />
          <IconButton
            label={t.next}
            icon={<Icon name="chevron-down" />}
            aria-keyshortcuts="j"
            disabled={!next}
            onClick={next}
            {...step}
          />
        </div>
      }
    >
      <div className={cn("flex flex-col gap-6", pending && "opacity-60")}>
        {children}
      </div>
    </Drawer>
  );
}
