import Link from "next/link";

import { discountHref } from "@/lib/admin/discounts/discounts-href";
import type { DiscountCellProps } from "@/types/components/pages/admin-discount";

// The code opens its editor.
export function DiscountCode({ row }: Pick<DiscountCellProps, "row">) {
  return (
    <Link
      href={discountHref(row.id)}
      prefetch={false}
      className="font-semibold break-all underline-offset-4 hover:underline focus-visible:underline"
    >
      {row.code}
    </Link>
  );
}
