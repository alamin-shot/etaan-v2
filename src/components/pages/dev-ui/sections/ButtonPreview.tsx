import { Button } from "@/components/ui/button";
import { BUTTON_VARIANTS, SIZES } from "@/constants/ui/variants";
import type { PreviewSectionContentProps } from "@/types/components/pages/dev-ui";

import { PreviewRow } from "@/components/pages/dev-ui/PreviewRow";

export function ButtonPreview({ copy }: PreviewSectionContentProps) {
  return (
    <>
      {BUTTON_VARIANTS.map((variant) => (
        <PreviewRow
          key={variant}
          label={`variant="${variant}" · md · disabled · loading`}
        >
          <Button variant={variant}>{copy.addToCart}</Button>
          <Button variant={variant} disabled>
            {copy.addToCart}
          </Button>
          <Button variant={variant} loading loadingLabel={copy.saving}>
            {copy.save}
          </Button>
        </PreviewRow>
      ))}
      <PreviewRow label="size sm · md · lg">
        {SIZES.map((size) => (
          <Button key={size} size={size}>
            {copy.save}
          </Button>
        ))}
      </PreviewRow>
      <PreviewRow label="iconLeft · iconRight (icons pending: Icon component)">
        <Button iconLeft="+">{copy.addToCart}</Button>
        <Button variant="outline" iconRight="→">
          {copy.viewMore}
        </Button>
      </PreviewRow>
      <PreviewRow label="href (renders a link) · fullWidth">
        <Button href="/en" variant="outline" fullWidth>
          {copy.continueShopping}
        </Button>
      </PreviewRow>
    </>
  );
}
