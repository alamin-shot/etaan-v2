import { LazyBulkDialogs } from "./LazyBulkDialogs";
import { LazyChangeDialogs } from "@/components/pages/admin-products/change/LazyChangeDialogs";
import { BinConfirm } from "@/components/shared/admin/list/tools/BinConfirm";
import type { TableDialogsProps } from "@/types/components/pages/admin-products";

// The dialogs behind the products table; each loads when it is first needed.
export function TableDialogs({
  table,
  categories,
  changes,
  tools,
  t,
}: TableDialogsProps) {
  const { bulk, bin, quick, many } = table;
  const { selected, count, clear } = bulk.selection;
  return (
    <>
      <BinConfirm
        confirm={bin.confirm}
        count={count}
        pending={bin.pending}
        t={tools}
      />
      {count ? (
        <LazyBulkDialogs bulk={bulk} categories={categories} t={t} />
      ) : null}
      {changes && (quick.row || many.open) ? (
        <LazyChangeDialogs
          setup={changes}
          ids={[...selected]}
          onSaved={() => {
            many.onClose();
            clear();
          }}
          {...{ categories, quick, many, t }}
        />
      ) : null}
    </>
  );
}
