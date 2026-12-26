import { RepeatingActions } from "./RepeatingActions";
import { Amount } from "@/components/shared/admin";
import { AdminList, ListEmpty, RowCard } from "@/components/shared/admin/list";
import { Badge } from "@/components/ui/badge";
import { choiceName } from "@/lib/admin/lists/choice-name";
import { formatIsoDate } from "@/lib/date/format-date";
import type { RepeatingExpense } from "@/types/api/admin/repeating-expenses";
import type { RepeatingTableProps } from "@/types/components/pages/admin-repeating";

// One row per expense that comes back every month.
export function RepeatingTable(props: RepeatingTableProps) {
  const { items, can, texts, t: listText } = props;
  const { t, words } = texts;
  const kind = (row: RepeatingExpense) => choiceName(texts.kinds, row.category);
  const next = ({ nextOn }: RepeatingExpense) =>
    nextOn ? formatIsoDate(nextOn, { dateStyle: "medium" }) : t.none;
  const status = ({ active }: RepeatingExpense) => (
    <Badge variant={active ? "success" : "neutral"}>
      {active ? t.on : t.off}
    </Badge>
  );
  const actions = (expense: RepeatingExpense) => (
    <RepeatingActions expense={expense} can={can} {...texts} />
  );
  return (
    <AdminList
      caption={t.heading}
      rows={items}
      rowId={(row) => row.id}
      rowName={(row) => `${kind(row)}, ${row.note || row.day}`}
      columns={[
        { id: "category", header: words.category, cell: kind },
        {
          id: "note",
          header: words.note,
          cell: (row) => <span className="break-words">{row.note}</span>,
        },
        { id: "day", header: t.day, align: "end", cell: (row) => row.day },
        { id: "next", header: t.next, cell: next },
        { id: "status", header: t.status, cell: status },
        {
          id: "amount",
          header: words.amount,
          align: "end",
          cell: (row) => <Amount money={row.amount} />,
        },
        { id: "actions", header: t.actions, align: "end", cell: actions },
      ]}
      card={(row) => (
        <RowCard
          title={kind(row)}
          side={<Amount money={row.amount} />}
          details={[row.note, `${t.next}: ${next(row)}`, status(row)]}
        >
          {actions(row)}
        </RowCard>
      )}
      empty={<ListEmpty text={t.empty} />}
      t={listText}
    />
  );
}
