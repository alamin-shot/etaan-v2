import { PreviewRow } from "@/components/pages/dev-ui/PreviewRow";
import { Swatch } from "@/components/ui/swatch";
import type { PreviewSectionContentProps } from "@/types/components/pages/dev-ui";

const SIZES = ["S", "M", "L", "XL", "XXL"];
const COLOURS = [
  { label: "Black", colour: "#111111" },
  { label: "Navy", colour: "#1f2a44" },
  { label: "Olive", colour: "#6b6b3a" },
  { label: "White", colour: "#ffffff" },
] as const;

export function SwatchPreview({ copy }: PreviewSectionContentProps) {
  return (
    <>
      <PreviewRow label='variant="size" · XL sold out (still selectable)'>
        <fieldset className="flex flex-wrap gap-2">
          <legend className="sr-only">{copy.size}</legend>
          {SIZES.map((size, i) => (
            <Swatch
              key={size}
              name={`size-${copy.light}`}
              value={size}
              label={size}
              defaultChecked={i === 1}
              soldOut={size === "XL"}
              soldOutLabel={copy.soldOut}
            />
          ))}
        </fieldset>
      </PreviewRow>
      <PreviewRow label='variant="colour" · Olive sold out'>
        <fieldset className="flex flex-wrap gap-1">
          <legend className="sr-only">{copy.colour}</legend>
          {COLOURS.map((c, i) => (
            <Swatch
              key={c.label}
              variant="colour"
              name={`colour-${copy.light}`}
              value={c.label}
              label={c.label}
              colour={c.colour}
              defaultChecked={i === 0}
              soldOut={c.label === "Olive"}
              soldOutLabel={copy.soldOut}
            />
          ))}
        </fieldset>
      </PreviewRow>
    </>
  );
}
