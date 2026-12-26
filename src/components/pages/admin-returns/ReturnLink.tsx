import Link from "next/link";

import { returnHref } from "@/lib/admin/returns/returns-href";
import type { ReturnCardProps } from "@/types/components/pages/admin-return";

// The number opens the case.
export function ReturnLink({ row }: Pick<ReturnCardProps, "row">) {
  return (
    <Link
      href={returnHref(row.id)}
      prefetch={false}
      className="font-semibold whitespace-nowrap underline-offset-4 hover:underline focus-visible:underline"
    >
      {row.number}
    </Link>
  );
}
