"use client";

import { LinkPanel } from "./LinkPanel";
import { useLinkPanel } from "@/hooks/admin/content/use-link-panel";
import { useTextTools } from "@/hooks/admin/content/use-text-tools";
import { cn } from "@/lib/cn";
import type { TextToolbarProps } from "@/types/components/pages/admin-content-page";

const TOOL =
  "min-h-9 rounded-control px-3 text-sm outline-offset-2 outline-focus hover:bg-bg-subtle focus-visible:outline-2 disabled:opacity-50 aria-pressed:bg-accent-soft aria-pressed:font-semibold";

// Named buttons, so nobody has to guess an icon.
export function TextToolbar({ editor, t }: TextToolbarProps) {
  const tools = useTextTools(editor);
  const panel = useLinkPanel(editor);
  return (
    <div className="border-b border-border">
      <div
        role="group"
        aria-label={t.toolbar}
        className="flex flex-wrap gap-1 p-2"
      >
        {tools.map(({ id, on, disabled, run }) => (
          <button
            key={id}
            type="button"
            aria-pressed={id === "undo" || id === "redo" ? undefined : on}
            disabled={disabled}
            onClick={run}
            className={cn(TOOL, id === "bold" && "font-bold")}
          >
            {t[id]}
          </button>
        ))}
        <button
          type="button"
          aria-expanded={panel.open}
          disabled={!panel.canOpen}
          title={panel.canOpen ? undefined : t.linkSelect}
          onClick={panel.toggle}
          className={TOOL}
        >
          {t.link}
        </button>
      </div>
      {panel.open ? <LinkPanel panel={panel} t={t} /> : null}
    </div>
  );
}
