import { ColourPicker } from "./ColourPicker";
import { SizePicker } from "./SizePicker";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { PriceTag } from "@/components/ui/price-tag";
import type { PurchasePanelViewProps } from "@/types/components/pages/product";

// Price, colour, size and "Add to bag". The button stays disabled until the cart exists (M6, D-217).
export function PurchasePanelView(props: PurchasePanelViewProps) {
  const { detail, labels, locale } = props;
  return (
    <div className="flex flex-col gap-4">
      {detail.priced ? (
        <PriceTag
          amount={detail.priced.price.amount}
          compareAt={detail.priced.compareAtPrice?.amount}
          locale={locale}
          variant="large"
          srLabels={labels.price}
        />
      ) : (
        <p className="text-sm text-fg-muted">{labels.priceUnavailable}</p>
      )}
      <ColourPicker {...props} />
      <SizePicker {...props} />
      <Button size="lg" fullWidth disabled iconRight={<Icon name="bag" />}>
        {labels.addToBag}
      </Button>
    </div>
  );
}
