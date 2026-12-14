import { DrawerTrigger } from "@/components/pages/product/drawers";
import { Swatch } from "@/components/ui/swatch";
import { fill } from "@/lib/text/fill";
import { formatNumber } from "@/lib/text/format-number";
import type { PurchasePanelViewProps } from "@/types/components/pages/product";

// Sizes of the chosen colour. Sold-out ones are struck through but can be chosen (D-033): that will
// offer "Notify me" in M6. The message line keeps its height, so nothing moves when it fills.
export function SizePicker({
  data,
  detail,
  labels,
  locale,
}: PurchasePanelViewProps) {
  const { stock, selection } = detail;
  const low = stock?.status === "low" && stock.qty;
  const message = low
    ? fill(labels.lowStock, { count: formatNumber(low, locale) })
    : stock?.status === "out"
      ? labels.sizeSoldOut
      : "";
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-4">
        <p id="size-label" className="text-sm">
          {labels.selectSize}
        </p>
        <DrawerTrigger
          drawer="size-guide"
          className="min-h-11 text-sm underline underline-offset-4"
        >
          {labels.sizeGuide}
        </DrawerTrigger>
      </div>
      <div
        role="radiogroup"
        aria-labelledby="size-label"
        className="flex flex-wrap gap-2"
      >
        {data.sizes.map((size) => (
          <Swatch
            key={size.code}
            name="size"
            value={size.code}
            label={size.label}
            checked={size.code === selection.size}
            onChange={() => detail.selectSize(size.code)}
            soldOut={detail.isSizeSoldOut(size.code)}
            soldOutLabel={labels.soldOut}
          />
        ))}
      </div>
      <p role="status" className="min-h-6 text-sm text-danger">
        {message}
      </p>
    </div>
  );
}
