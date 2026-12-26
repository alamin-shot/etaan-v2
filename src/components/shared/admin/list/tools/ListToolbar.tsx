import { ListSettings } from "./ListSettings";
import { SortLink } from "./SortLink";
import { ListViews } from "@/components/shared/admin/list/views/ListViews";
import { DownloadLink } from "@/components/shared/admin/DownloadLink";
import { ListSummary } from "@/components/shared/admin/list/ListSummary";
import { uiText } from "@/lib/admin/ui-text";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { ListToolbarProps } from "@/types/components/shared/admin-items";

// Above a list: how many rows, the CSV file, columns and rows per page; on a phone also the sorting.
export async function ListToolbar({
  tools,
  columns,
  pages,
  t,
}: ListToolbarProps) {
  const ui = uiText(await getDictionary("admin"));
  const { exportHref, sort, sortable, list, prefs } = tools;
  return (
    <div className="flex flex-col gap-2">
      <ListViews list={list} views={tools.views} t={tools.t.views} ui={ui} />
      <div className="flex flex-wrap items-center gap-2">
        <div className="me-auto">
          {pages ? <ListSummary {...pages} t={t} /> : null}
        </div>
        {exportHref ? (
          <DownloadLink href={exportHref}>{tools.t.list.export}</DownloadLink>
        ) : null}
        <ListSettings
          key={`${prefs.size}${prefs.hidden.join()}`}
          list={list}
          prefs={prefs}
          columns={columns.slice(1)}
          t={tools.t.list}
          ui={ui}
        />
      </div>
      <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-fg-muted md:hidden">
        {columns
          .filter(({ id }) => sortable.includes(id))
          .map(({ id, label }) => (
            <SortLink
              key={id}
              id={id}
              header={label}
              aria-current={sort?.id === id ? "true" : undefined}
              tools={tools}
              t={t}
            />
          ))}
      </div>
    </div>
  );
}
