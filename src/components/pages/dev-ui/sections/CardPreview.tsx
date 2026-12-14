import { Card } from "@/components/ui/card";
import { CARD_VARIANTS } from "@/constants/ui/variants";
import type { PreviewSectionContentProps } from "@/types/components/pages/dev-ui";
import { PreviewRow } from "@/components/pages/dev-ui/PreviewRow";

export function CardPreview({ copy }: PreviewSectionContentProps) {
  return (
    <PreviewRow label="plain · outlined · elevated (padding md)">
      {CARD_VARIANTS.map((variant) => (
        <Card key={variant} variant={variant} className="w-44">
          <span
            aria-hidden="true"
            className="mb-3 block aspect-2/3 bg-image-frame"
          />
          <p className="text-xs font-medium caps">{copy.sample}</p>
          <p className="text-2xs caps text-fg-muted">{copy.meta}</p>
        </Card>
      ))}
    </PreviewRow>
  );
}
