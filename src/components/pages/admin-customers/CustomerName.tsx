import Link from "next/link";

import { CustomerMarks } from "@/components/shared/admin/customers/CustomerMarks";
import { customerHref } from "@/lib/admin/customers/customers-href";
import { toLocalPhone } from "@/lib/auth/to-bd-phone";
import type { CustomerNameProps } from "@/types/components/pages/admin-customer";

// The name opens the customer; the number and what stands out below.
export function CustomerName({ row, t }: CustomerNameProps) {
  return (
    <div className="flex min-w-0 flex-col items-start gap-0.5">
      <Link
        href={customerHref(row.id)}
        prefetch={false}
        className="font-semibold break-words underline-offset-4 hover:underline focus-visible:underline"
      >
        {row.name}
      </Link>
      <span className="text-xs text-fg-muted">{toLocalPhone(row.phone)}</span>
      <CustomerMarks row={row} t={t} />
    </div>
  );
}
