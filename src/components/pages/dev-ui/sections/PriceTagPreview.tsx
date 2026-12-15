import { PreviewRow } from "@/components/pages/dev-ui/PreviewRow";
import { PriceTag } from "@/components/ui/price-tag";
import type { PreviewDemoProps } from "@/types/components/pages/dev-ui";

export function PriceTagPreview({ copy }: PreviewDemoProps) {
  const srLabels = { current: copy.salePrice, original: copy.originalPrice };
  return (
    <>
      <PreviewRow label="default · compareAt (sale) · large">
        <PriceTag amount={125_000} />
        <PriceTag amount={99_000} compareAt={150_000} srLabels={srLabels} />
        <PriceTag amount={1_250_000} variant="large" />
      </PreviewRow>
    </>
  );
}
