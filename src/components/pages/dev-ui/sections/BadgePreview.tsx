import { Badge } from "@/components/ui/badge";
import { BADGE_VARIANTS } from "@/constants/ui/variants";
import type { PreviewSectionContentProps } from "@/types/components/pages/dev-ui";
import { PreviewRow } from "@/components/pages/dev-ui/PreviewRow";

export function BadgePreview({ copy }: PreviewSectionContentProps) {
  return (
    <>
      <PreviewRow label="variants · md">
        {BADGE_VARIANTS.map((variant, i) => (
          <Badge key={variant} variant={variant}>
            {copy.badges[i]}
          </Badge>
        ))}
      </PreviewRow>
      <PreviewRow label="size sm">
        {BADGE_VARIANTS.map((variant, i) => (
          <Badge key={variant} variant={variant} size="sm">
            {copy.badges[i]}
          </Badge>
        ))}
      </PreviewRow>
    </>
  );
}
