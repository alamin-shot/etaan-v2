import { Skeleton } from "@/components/ui/skeleton";
import { PreviewRow } from "@/components/pages/dev-ui/PreviewRow";

export function SkeletonPreview() {
  return (
    <>
      <PreviewRow label='variant="text" lines={3}'>
        <Skeleton variant="text" lines={3} className="max-w-xs" />
      </PreviewRow>
      <PreviewRow label='variant="rect" · variant="circle"'>
        <Skeleton className="aspect-2/3 h-auto w-32" />
        <Skeleton variant="circle" />
      </PreviewRow>
    </>
  );
}
