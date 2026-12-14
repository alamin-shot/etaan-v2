import { previewLabels } from "@/components/pages/dev-ui/preview-labels";
import { PreviewRow } from "@/components/pages/dev-ui/PreviewRow";
import { Pagination } from "@/components/ui/pagination";
import type { PreviewMoreProps } from "@/types/components/pages/dev-ui";

// Real links (crawlable); in the preview they only add ?page= to this page.
export function PaginationPreview({ more, locale }: PreviewMoreProps) {
  const l = previewLabels(more, locale);
  const labels = {
    nav: more.pageNav,
    previous: more.previous,
    next: more.next,
    page: l.page,
    status: l.pageStatus,
  };
  const hrefFor = (n: number) => `/${locale}/dev/ui?page=${n}` as const;
  return (
    <>
      <PreviewRow label='variant="numbers" page 5 of 12'>
        <Pagination
          page={5}
          totalPages={12}
          hrefFor={hrefFor}
          locale={locale}
          labels={labels}
        />
      </PreviewRow>
      <PreviewRow label='variant="simple" page 1 of 3'>
        <Pagination
          page={1}
          totalPages={3}
          hrefFor={hrefFor}
          locale={locale}
          labels={labels}
          variant="simple"
        />
      </PreviewRow>
    </>
  );
}
