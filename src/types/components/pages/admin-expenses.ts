import type { ReactNode } from "react";

import type { ListChoices } from "@/types/admin/lists";
import type { ListTools } from "@/types/admin/list-tools";
import type {
  Expense,
  ExpenseList,
  ExpenseQuery,
} from "@/types/api/admin/expenses";
import type { AdminUiText } from "@/types/components/shared/admin-editor";
import type { CalendarLabels } from "@/types/components/ui/calendar";
import type { AdminMessages } from "@/types/forms/admin";
import type { OfficeText } from "@/types/forms/admin-office";

export type ExpenseText = OfficeText["expenses"];

export type ExpenseTexts = {
  kinds: ListChoices;
  calendar: CalendarLabels;
  t: ExpenseText;
  ui: AdminUiText;
};

/** Kind, amount and note; `children` stand after the kind. */
export type ExpenseFieldsProps = Pick<ExpenseTexts, "kinds" | "t"> & {
  /** The kind it has, also when that one was hidden since. */
  chosen?: string;
  children: ReactNode;
};

export type ExpenseFormProps = ExpenseTexts & {
  /** null: a new one. */
  expense: Expense | null;
};

export type ExpenseActionsProps = ExpenseTexts & {
  expense: Expense;
  can: { edit: boolean; delete: boolean };
};

export type ExpensesTableProps = Pick<ExpenseActionsProps, "can"> & {
  list: ExpenseList;
  tools: ListTools | null;
  query: ExpenseQuery;
  texts: ExpenseTexts;
  t: AdminMessages["list"];
};
