import { SaveNextButton } from "@/components/shared/admin/editor/SaveNextButton";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import type { SaveBarProps } from "@/types/components/shared/admin-panel";

// An editor's save bar: it stays on screen while there is something to save, and says "saved"
// afterwards. The status line is always in the page, so screen readers hear both.
export function SaveBar({
  always = false,
  dirty,
  saving,
  saved,
  save,
  savingLabel,
  next,
  onDiscard,
  t,
}: SaveBarProps) {
  const editing = always || dirty || saving;
  return (
    <div
      className={cn(
        "sticky bottom-4 z-10 flex flex-wrap items-center gap-2 text-sm",
        (editing || saved) &&
          "rounded-control border border-border-strong bg-bg py-2 ps-4 pe-2 shadow-lg",
      )}
    >
      <p role="status" className="me-auto min-w-0 py-2 empty:p-0">
        {dirty ? t.unsaved : saved}
      </p>
      {dirty && !saving ? (
        <Button type="button" variant="ghost" size="sm" onClick={onDiscard}>
          {t.discard}
        </Button>
      ) : null}
      {editing && next ? (
        <span className="order-last">
          <SaveNextButton size="sm" disabled={saving}>
            {next}
          </SaveNextButton>
        </span>
      ) : null}
      {editing ? (
        <Button
          type="submit"
          size="sm"
          loading={saving}
          loadingLabel={savingLabel}
        >
          {save}
        </Button>
      ) : null}
    </div>
  );
}
