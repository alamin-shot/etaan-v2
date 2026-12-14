import { PageNumbers } from "./PageNumbers";
import { PageStep } from "./PageStep";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import { pageRange, pageRangeCompact } from "@/lib/ui/page-range";
import type { PaginationProps } from "@/types/components/ui/pagination";

// Real links, so crawlers can reach every page (Part 2d). Server component. Phones get a compact
// list (first, current, last) so it fits 360 px with 44 px targets; the other list is display:none.
export function Pagination<T extends string>({
  page,
  totalPages,
  hrefFor,
  labels,
  locale,
  variant = "numbers",
  className,
}: PaginationProps<T>) {
  if (totalPages <= 1) return null;

  return (
    <nav
      aria-label={labels.nav}
      className={cn("flex items-center justify-center sm:gap-1", className)}
    >
      <PageStep
        href={page > 1 ? hrefFor(page - 1) : undefined}
        label={labels.previous}
      >
        <Icon name="chevron-left" />
      </PageStep>
      {variant === "simple" ? (
        <p className="px-3 text-sm">{labels.status(page, totalPages)}</p>
      ) : (
        <>
          <PageNumbers
            items={pageRangeCompact(page, totalPages)}
            page={page}
            hrefFor={hrefFor}
            labels={labels}
            locale={locale}
            className="sm:hidden"
          />
          <PageNumbers
            items={pageRange(page, totalPages)}
            page={page}
            hrefFor={hrefFor}
            labels={labels}
            locale={locale}
            className="hidden gap-1 sm:flex"
          />
        </>
      )}
      <PageStep
        href={page < totalPages ? hrefFor(page + 1) : undefined}
        label={labels.next}
      >
        <Icon name="chevron-right" />
      </PageStep>
    </nav>
  );
}
