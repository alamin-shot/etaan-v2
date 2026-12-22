import { ColourPicker } from "./ColourPicker";
import { SizePicker } from "./SizePicker";
import { AddToBagButton } from "@/components/features/cart/AddToBagButton";
import { PriceTag } from "@/components/ui/price-tag";
import { chosenSku } from "@/lib/catalog/chosen-sku";
import type { PurchasePanelViewProps } from "@/types/components/pages/product";

// Price, colour, size and "Add to bag" (L5): the SKU is set once a size is chosen.
export function PurchasePanelView(props: PurchasePanelViewProps) {
  const { detail, labels } = props;
  return (
    <div className="flex flex-col gap-4">
      {detail.priced ? (
        <PriceTag
          amount={detail.priced.price.amount}
          compareAt={detail.priced.compareAtPrice?.amount}
          variant="large"
          srLabels={labels.price}
        />
      ) : (
        <p className="text-sm text-fg-muted">{labels.priceUnavailable}</p>
      )}
      <ColourPicker {...props} />
      <SizePicker {...props} />
      <AddToBagButton
        skuId={chosenSku(detail)}
        skuNow={detail.skuNow}
        soldOut={detail.stock?.status === "out"}
        label={labels.addToBag}
        labels={labels.cart}
      />
    </div>
  );
}
