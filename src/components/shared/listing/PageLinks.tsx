import Link from "next/link";

import { fill } from "@/lib/text/fill";
import { formatNumber } from "@/lib/text/format-number";
import type { PageLinksProps } from "@/types/components/shared/listing-results";

// Plain `?page=n` links in the HTML so crawlers reach every product (D-136, never blocked by
// robots, D-142). Load more is the main control; these stay small under it.
export function PageLinks({
  basePath,
  totalPages,
  label,
  pageLabel,
  query,
  locale,
}: PageLinksProps) {
  if (totalPages <= 1) return null;
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);
  const href = (page: number) => {
    const search = new URLSearchParams(query ? { q: query } : {});
    if (page > 1) search.set("page", String(page));
    const text = search.toString();
    return text ? (`${basePath}?${text}` as const) : basePath;
  };
  return (
    <nav aria-label={label} className="flex justify-center">
      <ul className="flex flex-wrap justify-center gap-x-3 gap-y-1 text-xs text-fg-muted">
        {pages.map((page) => (
          <li key={page}>
            <Link
              href={href(page)}
              aria-label={fill(pageLabel, { page: formatNumber(page, locale) })}
              className="inline-flex min-h-11 min-w-11 items-center justify-center underline-offset-4 hover:underline"
            >
              {formatNumber(page, locale)}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
