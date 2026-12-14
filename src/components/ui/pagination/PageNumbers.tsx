import Link from "next/link";

import { cn } from "@/lib/cn";
import { formatNumber } from "@/lib/text/format-number";
import type { PageNumbersProps } from "@/types/components/ui/pagination";

const cell = "flex size-11 items-center justify-center text-sm tabular-nums";

// One list of page links and gaps (Pagination renders a compact one for phones and a full one).
export function PageNumbers<T extends string>({
  items,
  page,
  hrefFor,
  labels,
  locale,
  className,
}: PageNumbersProps<T>) {
  return (
    <ul className={cn("flex items-center", className)}>
      {items.map((item, i) => (
        <li key={item === "gap" ? `gap-${i}` : item}>
          {item === "gap" ? (
            <span aria-hidden="true" className={cn(cell, "text-fg-muted")}>
              …
            </span>
          ) : (
            <Link
              href={hrefFor(item)}
              aria-label={labels.page(item)}
              aria-current={item === page ? "page" : undefined}
              className={cn(
                cell,
                "hover:bg-bg-subtle aria-[current=page]:bg-bg-inverse aria-[current=page]:font-bold aria-[current=page]:text-fg-inverse",
              )}
            >
              {formatNumber(item, locale)}
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
}
