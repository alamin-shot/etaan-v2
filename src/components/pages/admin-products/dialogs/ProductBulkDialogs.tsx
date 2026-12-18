import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { Select } from "@/components/ui/select";
import { fill } from "@/lib/text/fill";
import type { ProductBulkDialogsProps } from "@/types/components/pages/admin-products";

// The confirm step of every bulk action (plan 07 §4): publish, archive, or pick a category.
export function ProductBulkDialogs({
  bulk,
  categories,
  t,
}: ProductBulkDialogsProps) {
  const text = t.products.confirm;
  const count = String(bulk.selection.count);
  const shared = {
    closeLabel: t.confirm.cancel,
    onConfirm: bulk.confirm,
    onCancel: bulk.close,
    t: t.confirm,
    pending: bulk.pending,
    pendingLabel: text.saving,
  };
  return (
    <>
      <ConfirmDialog
        {...shared}
        open={bulk.dialog === "publish"}
        title={fill(text.publishTitle, { count })}
        message={text.publishMessage}
        confirmLabel={t.products.bulk.publish}
      />
      <ConfirmDialog
        {...shared}
        open={bulk.dialog === "archive"}
        title={fill(text.archiveTitle, { count })}
        message={text.archiveMessage}
        confirmLabel={t.products.bulk.archive}
      />
      <ConfirmDialog
        {...shared}
        open={bulk.dialog === "setCategory"}
        title={fill(text.categoryTitle, { count })}
        message={
          <Select
            label={text.categoryLabel}
            placeholder={text.categoryLabel}
            options={categories}
            value={bulk.categoryId}
            onChange={bulk.setCategoryId}
            required
          />
        }
        confirmLabel={text.apply}
      />
    </>
  );
}
