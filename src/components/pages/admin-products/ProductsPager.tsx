import { Pagination } from "@/components/ui/pagination";
import { productsHref } from "@/lib/admin/products/products-href";
import { fill } from "@/lib/text/fill";
import type { ProductsPagerProps } from "@/types/components/pages/admin-products";

// Real page links (keep filters and sort), server rendered.
export function ProductsPager({
  query,
  total,
  pageSize,
  t,
}: ProductsPagerProps) {
  return (
    <Pagination
      page={query.page}
      totalPages={Math.ceil(total / pageSize)}
      hrefFor={(page) => productsHref(query, page)}
      labels={{
        nav: t.pagination,
        previous: t.previous,
        next: t.next,
        page: (n) => fill(t.page, { n }),
        status: (n, all) => fill(t.pageStatus, { n, total: all }),
      }}
    />
  );
}
