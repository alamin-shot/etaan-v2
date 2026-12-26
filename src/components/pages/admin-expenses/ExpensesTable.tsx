import { ExpenseActions } from "./forms/ExpenseActions";
import { Amount } from "@/components/shared/admin";
import { AdminList, RowCard } from "@/components/shared/admin/list";
import { choiceName } from "@/lib/admin/lists/choice-name";
import { formatIsoDate } from "@/lib/date/format-date";
import { expensesHref } from "@/lib/admin/office-href";
import type { Expense } from "@/types/api/admin/expenses";
import type { ExpensesTableProps } from "@/types/components/pages/admin-expenses";

// One row per expense, newest day first.
export function ExpensesTable(props: ExpensesTableProps) {
  const { list, query, can, texts, tools, t: listText } = props;
  const { t } = texts;
  const kind = ({ category }: Expense) => choiceName(texts.kinds, category);
  const day = ({ date }: Expense) =>
    formatIsoDate(date, { dateStyle: "medium" });
  const actions = (expense: Expense) => (
    <ExpenseActions
      expense={expense}
      // The row menu deletes into the bin.
      can={{ ...can, delete: can.delete && !tools }}
      {...texts}
    />
  );
  return (
    <AdminList
      caption={t.heading}
      rows={list.items}
      rowId={(row) => row.id}
      rowName={(row) => `${kind(row)}, ${day(row)}`}
      columns={[
        { id: "date", header: t.date, cell: day },
        {
          id: "category",
          header: t.category,
          cell: kind,
        },
        {
          id: "note",
          header: t.note,
          cell: (row) => <span className="break-words">{row.note}</span>,
        },
        { id: "by", header: t.by, cell: (row) => row.by },
        {
          id: "amount",
          header: t.amount,
          align: "end",
          cell: (row) => <Amount money={row.amount} />,
        },
        { id: "actions", header: t.actions, align: "end", cell: actions },
      ]}
      card={(row) => (
        <RowCard
          title={kind(row)}
          side={<Amount money={row.amount} />}
          details={[day(row), row.by, row.note]}
        >
          {actions(row)}
        </RowCard>
      )}
      pages={{ ...list, hrefFor: (n) => expensesHref(query, n) }}
      tools={tools}
      item={() => ({})}
      t={listText}
    />
  );
}
