import type { RowData } from "@tanstack/react-table";

import { ListSummary } from "./ListSummary";
import { ItemProblems } from "./tools/ItemProblems";
import { ListToolbar } from "./tools/ListToolbar";
import type { ListTopProps } from "@/types/components/shared/admin-items";

// Above a list: how many rows; with the tools of plan 26 also CSV, columns, and what went wrong.
export function ListTop<T extends RowData>({
  tools,
  columns,
  pages,
  t,
}: ListTopProps<T>) {
  if (!tools) return pages ? <ListSummary {...pages} t={t} /> : null;
  return (
    <>
      <ListToolbar
        tools={tools}
        columns={columns.map(({ id, header }) => ({ id, label: header }))}
        pages={pages}
        t={t}
      />
      <ItemProblems t={tools.t.items} />
    </>
  );
}
