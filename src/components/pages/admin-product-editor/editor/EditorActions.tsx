import { Button } from "@/components/ui/button";
import type { EditorActionsProps } from "@/types/components/pages/admin-product-editor";

// Save (or create), duplicate and delete. Duplicate and delete work on the saved product, so
// they wait until the changes are saved.
export function EditorActions({
  isNew,
  can,
  deletable,
  dirty,
  saving,
  actions,
  t,
}: EditorActionsProps) {
  const a = t.actions;
  return (
    <div className="sticky bottom-4 z-10 flex flex-wrap items-center gap-3 rounded-card border border-border-strong bg-bg p-3 shadow-lg">
      {can.edit || (isNew ? can.create : can.stock) ? (
        <Button type="submit" loading={saving} loadingLabel={a.saving}>
          {isNew ? a.create : a.save}
        </Button>
      ) : null}
      {!isNew && can.create ? (
        <Button
          type="button"
          variant="outline"
          disabled={dirty}
          loading={actions.duplicating}
          onClick={actions.duplicate}
        >
          {a.duplicate}
        </Button>
      ) : null}
      {!isNew && can.delete && deletable ? (
        <Button
          type="button"
          variant="danger"
          disabled={dirty}
          onClick={actions.askDelete}
        >
          {a.delete}
        </Button>
      ) : null}
      {dirty && !isNew ? (
        <p className="text-sm text-fg-muted">{a.saveFirst}</p>
      ) : null}
    </div>
  );
}
