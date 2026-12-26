import { ChangeFields } from "./ChangeFields";
import { ChangePreview } from "./ChangePreview";
import { Form, FormAlert } from "@/components/shared/form";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { useProductChange } from "@/hooks/admin/products/use-product-change";
import { uiText } from "@/lib/admin/ui-text";
import { fill } from "@/lib/text/fill";
import type { ProductChangeDialogProps } from "@/types/components/pages/admin-product-change-parts";

// First what changes, then every old and new price, then it is saved (plan 26 D).
export function ProductChangeDialog({
  setup,
  many,
  ids,
  onSaved,
  t: admin,
}: ProductChangeDialogProps) {
  const { t } = setup;
  const ui = uiText(admin);
  const change = useProductChange({ ids, onSaved, t, ui });
  const { action, preview } = change;
  const loading = { loading: action.pending, loadingLabel: ui.editor.saving };
  const count = String(preview?.items.length ?? 0);
  return (
    <Modal
      open={many.open}
      onClose={many.onClose}
      title={fill(t.title, { count: String(ids.length) })}
      closeLabel={ui.confirm.cancel}
    >
      <Form
        form={change.form}
        onSubmit={preview ? change.save : change.show}
        className="flex flex-col gap-4"
      >
        {preview ? (
          <ChangePreview preview={preview} t={t} />
        ) : (
          <ChangeFields {...change} {...setup} ids={ids} />
        )}
        {action.error ? (
          <FormAlert tone="error">{action.error}</FormAlert>
        ) : null}
        <div className="flex flex-wrap justify-end gap-3">
          {preview ? (
            <Button type="button" variant="ghost" onClick={change.back}>
              {t.back}
            </Button>
          ) : null}
          {preview?.items.length === 0 ? null : (
            <Button type="submit" {...loading}>
              {preview ? fill(t.save, { count }) : t.show}
            </Button>
          )}
        </div>
      </Form>
    </Modal>
  );
}
