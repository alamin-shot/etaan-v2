import { Loader } from "@/components/shared/loader";
import type { PreviewSectionContentProps } from "@/types/components/pages/dev-ui";
import { PreviewRow } from "@/components/pages/dev-ui/PreviewRow";

// The fullscreen variant covers the page, so it is shown by the route loading.tsx instead.
export function LoaderPreview({ copy }: PreviewSectionContentProps) {
  return (
    <>
      <PreviewRow label='variant="section"'>
        <Loader
          variant="section"
          label={copy.loading}
          className="min-h-24 border border-border"
        />
      </PreviewRow>
      <PreviewRow label='variant="inline"'>
        <span className="text-sm">
          {copy.loading} <Loader variant="inline" label={copy.loading} />
        </span>
      </PreviewRow>
    </>
  );
}
