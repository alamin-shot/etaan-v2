import { Swatch } from "@/components/ui/swatch";
import { isHexColour } from "@/lib/catalog/is-hex-colour";
import type { PurchasePanelViewProps } from "@/types/components/pages/product";

// Colour name above the swatches; the chosen one is underlined (reference §17.7).
export function ColourPicker({ data, detail, labels }: PurchasePanelViewProps) {
  const { colour } = detail.selection;
  const name = data.colours.find((item) => item.code === colour)?.name;
  return (
    <fieldset>
      <legend className="text-sm">
        {labels.colour}: <span className="font-medium">{name}</span>
      </legend>
      <div className="-ml-1.5 flex flex-wrap">
        {data.colours.map((item) => (
          <Swatch
            key={item.code}
            variant="colour"
            name="colour"
            value={item.code}
            label={item.name}
            colour={isHexColour(item.swatch) ? item.swatch : undefined}
            checked={item.code === colour}
            onChange={() => detail.selectColour(item.code)}
            soldOut={detail.isColourSoldOut(item.code)}
            soldOutLabel={labels.soldOut}
          />
        ))}
      </div>
    </fieldset>
  );
}
