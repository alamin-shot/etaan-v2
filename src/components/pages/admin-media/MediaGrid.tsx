import { MediaCard } from "./MediaCard";
import { ListEmpty, ListPager } from "@/components/shared/admin/list";
import { mediaHref } from "@/lib/admin/office-href";
import type { MediaGridProps } from "@/types/components/pages/admin-media";

// The photos of this page of the list.
export function MediaGrid({ list, query, ...shared }: MediaGridProps) {
  const { admin, t } = shared;
  if (!list.items.length) return <ListEmpty text={t.empty} />;
  return (
    <>
      <ul
        aria-label={t.list}
        className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-6"
      >
        {list.items.map((item) => (
          <li key={item.id}>
            <MediaCard item={item} {...shared} />
          </li>
        ))}
      </ul>
      <ListPager
        {...list}
        hrefFor={(page) => mediaHref(query, page)}
        t={admin.list}
      />
    </>
  );
}
