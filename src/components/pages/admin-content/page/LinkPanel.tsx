import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { LinkPanelProps } from "@/types/components/pages/admin-content-page";

// Where the selected words lead. Enter sets the link and never saves the page.
export function LinkPanel({ panel, t }: LinkPanelProps) {
  return (
    <div className="flex flex-wrap items-start gap-3 border-t border-border p-3">
      <Input
        label={t.linkLabel}
        hint={t.linkHint}
        error={panel.bad ? t.linkBad : undefined}
        value={panel.href}
        onChange={(event) => panel.setHref(event.target.value)}
        onKeyDown={(event) => {
          if (event.key !== "Enter") return;
          event.preventDefault();
          panel.apply();
        }}
        autoComplete="off"
        className="min-w-60 flex-1"
      />
      <div className="flex gap-2 pt-6">
        <Button type="button" size="sm" onClick={panel.apply}>
          {t.linkApply}
        </Button>
        {panel.hasLink ? (
          <Button
            type="button"
            size="sm"
            variant="ghost"
            onClick={panel.remove}
          >
            {t.unlink}
          </Button>
        ) : null}
      </div>
    </div>
  );
}
