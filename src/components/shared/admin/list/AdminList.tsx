import type { RowData } from "@tanstack/react-table";

import { ListEmpty } from "./ListEmpty";
import { ListPager } from "./ListPager";
import { ListTop } from "./ListTop";
import { ItemsBar } from "./tools/ItemsBar";
import { toolColumns } from "./tools/tool-columns";
import { ToolCard } from "./tools/ToolCard";
import { CardList } from "@/components/shared/admin/data-table/CardList";
import { DataTableBody } from "@/components/shared/admin/data-table/DataTableBody";
import { DataTableHead } from "@/components/shared/admin/data-table/DataTableHead";
import { TableFrame } from "@/components/shared/admin/data-table/TableFrame";
import { Button } from "@/components/ui/button";
import { keepSort } from "@/lib/admin/list/sort-href";
import type { AdminListProps } from "@/types/components/shared/admin-page";

// A list drawn on the server. With `tools` (plan 26) its headings sort and columns can be hidden;
// with `item` as well, rows have a tick box and a ⋯ menu. Only those small parts are browser code.
export function AdminList<T extends RowData>({
  card,
  empty,
  pages,
  tools = null,
  item,
  ...plain
}: AdminListProps<T>) {
  const { rows, rowId, caption, t } = plain;
  const table = tools
    ? { ...plain, columns: toolColumns({ ...plain, tools, item }) }
    : plain;
  const view = rows.map((row) => ({
    id: rowId(row),
    original: row,
    cells: table.columns.map(({ id, cell }) => ({ id, content: cell(row) })),
  }));
  const cardOf = (row: T) =>
    tools ? (
      <ToolCard {...plain} tools={tools} item={item} row={row}>
        {card(row)}
      </ToolCard>
    ) : (
      card(row)
    );
  const shown = tools && item ? tools.items : null;
  return (
    <div className="flex flex-col gap-4">
      <ListTop tools={tools} columns={plain.columns} pages={pages} t={t} />
      {rows.length ? (
        <>
          <CardList {...table} card={cardOf} />
          <TableFrame caption={caption} className="max-md:hidden">
            <DataTableHead {...table} sort={tools?.sort} />
            <DataTableBody {...table} rows={view} />
          </TableFrame>
        </>
      ) : (
        (empty ?? (
          <ListEmpty text={t.noResults}>
            {pages ? (
              <Button href={pages.hrefFor(1)} variant="outline" size="sm">
                {t.clearFilters}
              </Button>
            ) : null}
          </ListEmpty>
        ))
      )}
      {tools && shown?.actions.length ? (
        <ItemsBar {...shown} search={tools.search} list={t} t={tools.t.items} />
      ) : null}
      {pages ? (
        <ListPager
          {...pages}
          hrefFor={(n) => keepSort(pages.hrefFor(n), tools)}
          t={t}
        />
      ) : null}
    </div>
  );
}
