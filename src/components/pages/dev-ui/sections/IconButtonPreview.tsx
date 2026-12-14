import { IconButton } from "@/components/ui/icon-button";
import { BUTTON_VARIANTS, SIZES } from "@/constants/ui/variants";
import type { PreviewSectionContentProps } from "@/types/components/pages/dev-ui";

import { PreviewRow } from "@/components/pages/dev-ui/PreviewRow";

// Text glyphs stand in until the Icon component is built (question M1-B1).
export function IconButtonPreview({ copy }: PreviewSectionContentProps) {
  return (
    <>
      <PreviewRow label="variants · md">
        {BUTTON_VARIANTS.filter((v) => v !== "link").map((variant) => (
          <IconButton
            key={variant}
            variant={variant}
            label={copy.close}
            icon="×"
          />
        ))}
      </PreviewRow>
      <PreviewRow label="size sm · md · lg · disabled">
        {SIZES.map((size) => (
          <IconButton
            key={size}
            size={size}
            variant="outline"
            label={copy.openBasket}
            icon="+"
          />
        ))}
        <IconButton variant="outline" label={copy.remove} icon="−" disabled />
      </PreviewRow>
    </>
  );
}
