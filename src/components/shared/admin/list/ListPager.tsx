import { Pagination } from "@/components/ui/pagination";
import { fill } from "@/lib/text/fill";
import type { ListPagerProps } from "@/types/components/shared/admin-list";

// Real page links of an admin list (`hrefFor` keeps the filters), server rendered.
export function ListPager({
  page,
  total,
  pageSize,
  hrefFor,
  t,
}: ListPagerProps) {
  return (
    <Pagination
      page={page}
      totalPages={Math.ceil(total / pageSize)}
      hrefFor={hrefFor}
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
