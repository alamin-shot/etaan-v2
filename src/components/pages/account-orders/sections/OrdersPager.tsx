import { Pagination } from "@/components/ui/pagination";
import { fill } from "@/lib/text/fill";
import type { OrdersPagerProps } from "@/types/components/pages/account-orders";

const hrefFor = (page: number) =>
  page > 1 ? (`/account/orders?page=${page}` as const) : "/account/orders";

export function OrdersPager({ pagination, t }: OrdersPagerProps) {
  return (
    <Pagination
      page={pagination.page}
      totalPages={pagination.totalPages}
      hrefFor={hrefFor}
      labels={{
        nav: t.pages,
        previous: t.previous,
        next: t.next,
        page: (n) => fill(t.page, { n }),
        status: (n, total) => fill(t.pageStatus, { n, total }),
      }}
    />
  );
}
