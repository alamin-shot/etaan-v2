import { Loader } from "@/components/shared/loader";
import { Button } from "@/components/ui/button";
import { Drawer } from "@/components/ui/drawer";
import { fill } from "@/lib/text/fill";
import { formatNumber } from "@/lib/text/format-number";
import type { QuickAddSheetViewProps } from "@/types/components/features/cart";

// The one shared size sheet of quick add (D-138): a size tap adds one to the bag.
export function QuickAddSheetView(props: QuickAddSheetViewProps) {
  const { target, sizes, failed, adding, errorCode, labels } = props;
  const message =
    errorCode === "OUT_OF_STOCK"
      ? labels.soldOut
      : errorCode === "QTY_LIMIT" && props.limit !== null
        ? fill(labels.qtyLimit, { max: formatNumber(props.limit) })
        : errorCode || failed
          ? labels.failed
          : "";
  return (
    <Drawer
      open
      onClose={props.onClose}
      title={fill(labels.chooseSizeFor, { name: target.name })}
      closeLabel={labels.close}
    >
      {sizes ? (
        <div className="flex flex-wrap gap-2" aria-busy={adding}>
          {sizes.map((s) => (
            <Button
              key={s.skuId}
              variant="outline"
              disabled={s.soldOut || adding}
              aria-label={
                s.soldOut ? `${s.size}, ${props.soldOutLabel}` : s.size
              }
              className={s.soldOut ? "line-through" : undefined}
              onClick={() => props.onAdd(s.skuId)}
            >
              {s.size}
            </Button>
          ))}
        </div>
      ) : failed ? null : (
        <Loader variant="section" />
      )}
      <p role="status" className="mt-3 min-h-6 text-sm text-danger">
        {message}
      </p>
    </Drawer>
  );
}
