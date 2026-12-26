import { Button } from "@/components/ui/button";
import type { DraftNoticeProps } from "@/types/components/shared/admin-editor";

// Unsaved work from before a reload: bring them back, or not.
export function DraftNotice({ onRestore, onDiscard, t }: DraftNoticeProps) {
  return (
    <div
      role="status"
      className="flex flex-wrap items-center gap-3 rounded-card border border-border-strong bg-bg px-4 py-3 text-sm"
    >
      <p className="me-auto">{t.text}</p>
      <Button size="sm" variant="ghost" onClick={onDiscard}>
        {t.discard}
      </Button>
      <Button size="sm" onClick={onRestore}>
        {t.restore}
      </Button>
    </div>
  );
}
