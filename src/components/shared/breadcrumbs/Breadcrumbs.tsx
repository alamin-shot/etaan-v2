import Link from "next/link";

import { cn } from "@/lib/cn";
import type { BreadcrumbsProps } from "@/types/seo/json-ld";

// "HOME / MEN / SHIRTS" (reference §4): links up the trail, the current page in bold, not a link. Not prefetched
// (D-222): the page itself comes first on phones.
export function Breadcrumbs<T extends string>({
  label,
  items,
  className,
}: BreadcrumbsProps<T>) {
  return (
    <nav aria-label={label} className={cn("min-w-0", className)}>
      <ol className="flex flex-wrap items-center gap-x-1 text-sm caps">
        {items.map((item, index) => (
          <li
            key={`${item.label}-${index}`}
            className="flex items-center gap-1"
          >
            {index > 0 ? (
              <span aria-hidden="true" className="text-fg-muted">
                /
              </span>
            ) : null}
            {item.href ? (
              <Link
                href={item.href}
                prefetch={false}
                className="text-fg-muted hover:text-fg"
              >
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="font-bold">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
