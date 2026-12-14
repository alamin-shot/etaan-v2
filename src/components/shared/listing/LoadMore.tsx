"use client";

import { Button } from "@/components/ui/button";
import { useLoadMore } from "@/hooks/listing/use-load-more";
import { fill } from "@/lib/text/fill";
import { formatNumber } from "@/lib/text/format-number";
import type { LoadMoreProps } from "@/types/components/shared/listing-results";

// "Showing 48 of 120" + Load more (D-136): a button, not infinite scroll, so the footer stays
// reachable and keyboard users stay in control. The count is announced politely.
export function LoadMore({
  q,
  baseQuery,
  defaultSort,
  labels,
  locale,
}: LoadMoreProps) {
  const api = useLoadMore({ q, baseQuery, defaultSort });
  return (
    <div className="flex flex-col items-center gap-3 py-8">
      <p aria-live="polite" className="text-sm text-fg-muted tabular-nums">
        {fill(labels.showing, {
          shown: formatNumber(api.shown, locale),
          total: formatNumber(api.total, locale),
        })}
      </p>
      {api.failed ? (
        <p role="alert" className="text-sm text-danger">
          {labels.loadFailed}
        </p>
      ) : null}
      {api.hasMore ? (
        <Button
          variant="outline"
          onClick={api.loadMore}
          loading={api.loading}
          loadingLabel={labels.loading}
        >
          {labels.loadMore}
        </Button>
      ) : null}
    </div>
  );
}
