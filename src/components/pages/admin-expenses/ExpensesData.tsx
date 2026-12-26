import { ExpensesTable } from "./ExpensesTable";
import { ExpenseForm } from "./forms/ExpenseForm";
import { FilterBar } from "@/components/shared/admin/list";
import { calendarLabels } from "@/lib/admin/calendar-labels";
import { dayFilters } from "@/lib/admin/list/day-filters";
import { expenseKinds } from "@/lib/admin/lists/fixed-choices";
import { listTools } from "@/lib/admin/list/list-tools";
import { parseListParams } from "@/lib/admin/list/parse-list-params";
import { expensesHref } from "@/lib/admin/office-href";
import { pageData } from "@/lib/admin/page-data";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { uiText } from "@/lib/admin/ui-text";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { formatMoney } from "@/lib/money/format-money";
import {
  expenseListSchema,
  expenseQuerySchema,
} from "@/validations/api/admin/expense-schemas";
import type { SearchViewProps } from "@/types/components/shared/admin-page";

export async function ExpensesData({ searchParams }: SearchViewProps) {
  const params = await searchParams;
  const query = parseListParams(expenseQuerySchema, params);
  const tools = await listTools("expenses", params);
  const [{ permissions }, admin, office, result] = await Promise.all([
    requirePermission("expenses.view", expensesHref(query, query.page)),
    getDictionary("admin"),
    getDictionary("adminOffice"),
    staffData(
      {
        method: "GET",
        path: "/admin/expenses",
        query: { ...query, ...tools?.query },
      },
      expenseListSchema,
    ),
  ]);
  const list = pageData(result, "Expenses");
  const t = office.expenses;
  const kinds = await expenseKinds(office);
  const texts = {
    calendar: calendarLabels(admin),
    kinds,
    t,
    ui: uiText(admin),
  };
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm">
          {t.sum}: <strong>{formatMoney(list.sum.amount)}</strong>
        </p>
        {permissions.includes("expenses.create") ? (
          <ExpenseForm expense={null} {...texts} />
        ) : null}
      </div>
      <FilterBar
        filters={[
          {
            kind: "select",
            name: "category",
            label: t.category,
            options: kinds.options,
          },
          ...dayFilters(admin, { from: t.from, to: t.to, date: t.anyDate }),
        ]}
        t={admin.list}
      />
      <ExpensesTable
        list={list}
        query={query}
        can={{
          edit: permissions.includes("expenses.edit"),
          // With the tools, "Delete" is in the ⋯ menu.
          delete: !tools && permissions.includes("expenses.delete"),
        }}
        texts={texts}
        tools={tools}
        t={admin.list}
      />
    </>
  );
}
