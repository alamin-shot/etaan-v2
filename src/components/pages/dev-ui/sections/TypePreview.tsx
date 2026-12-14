import { PREVIEW_TYPE_SCALE } from "@/constants/dev-ui/preview-tokens";
import type { PreviewSectionContentProps } from "@/types/components/pages/dev-ui";

export function TypePreview({ copy }: PreviewSectionContentProps) {
  return (
    <div className="flex flex-col gap-3">
      {PREVIEW_TYPE_SCALE.map((size) => (
        <p key={size} className={`${size} truncate`}>
          <span className="mr-3 font-mono text-2xs text-fg-muted">{size}</span>
          {copy.sample}
        </p>
      ))}
      <p className="text-2xs caps text-fg-muted">{copy.meta}</p>
      <p className="text-sm">
        <span className="font-normal">400 </span>
        <span className="font-medium">500 </span>
        <span className="font-bold">700</span>
      </p>
    </div>
  );
}
