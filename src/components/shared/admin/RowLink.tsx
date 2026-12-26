import Link from "next/link";

import type { RowLinkProps } from "@/types/components/shared/admin-page";

// The name in the first column of a list: it opens the item.
export function RowLink<T extends string>({ href, children }: RowLinkProps<T>) {
  return (
    <Link
      href={href}
      prefetch={false}
      className="font-semibold break-words underline-offset-4 hover:underline focus-visible:underline"
    >
      {children}
    </Link>
  );
}
