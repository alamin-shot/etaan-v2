import Link from "next/link";

import { SortText } from "@/components/shared/admin/data-table/SortText";
import { sortHref } from "@/lib/admin/list/sort-href";
import { fill } from "@/lib/text/fill";
import type { SortLinkProps } from "@/types/components/shared/admin-items";

// A column heading that sorts: a plain link, so the list needs no code for it.
export function SortLink({ id, header, tools, t }: SortLinkProps) {
  const { sort } = tools;
  return (
    <Link
      href={sortHref(tools, id)}
      replace
      scroll={false}
      prefetch={false}
      aria-label={fill(t.sortBy, { column: header })}
      className="inline-flex items-center gap-1 font-medium tracking-wide uppercase hover:text-fg focus-visible:outline-2 focus-visible:outline-focus"
    >
      <SortText
        header={header}
        sorted={sort?.id === id ? sort.direction : undefined}
      />
    </Link>
  );
}
