import { Button } from "@/components/ui/button";
import type { EditorActionsProps } from "@/types/components/pages/admin-product-editor";

// Duplicate and delete. They work on the saved product, so they wait until changes are saved.
export function EditorActions({
  can,
  deletable,
  dirty,
  actions,
  t,
}: EditorActionsProps) {
  const a = t.actions;
  const canDelete = can.delete && deletable;
  if (!can.create && !canDelete) return null;
  return (
    <div className="flex flex-wrap items-center gap-3">
      {can.create ? (
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={dirty}
          loading={actions.duplicating}
          onClick={actions.duplicate}
        >
          {a.duplicate}
        </Button>
      ) : null}
      {canDelete ? (
        <Button
          type="button"
          variant="danger"
          size="sm"
          disabled={dirty}
          onClick={actions.askDelete}
        >
          {a.delete}
        </Button>
      ) : null}
      {dirty ? <p className="text-sm text-fg-muted">{a.saveFirst}</p> : null}
    </div>
  );
}
