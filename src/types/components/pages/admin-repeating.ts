import type { RepeatingExpense } from "@/types/api/admin/repeating-expenses";
import type { ExpenseTexts } from "@/types/components/pages/admin-expenses";
import type { AdminMessages } from "@/types/forms/admin";
import type { OfficeText } from "@/types/forms/admin-office";

export type RepeatingTexts = Pick<ExpenseTexts, "kinds" | "ui"> & {
  t: OfficeText["repeating"];
  /** The words both kinds of expenses share. */
  words: ExpenseTexts["t"];
};

export type RepeatingFormProps = RepeatingTexts & {
  /** null: a new one. */
  expense: RepeatingExpense | null;
};

export type RepeatingActionsProps = RepeatingTexts & {
  expense: RepeatingExpense;
  can: { edit: boolean; delete: boolean };
};

export type RepeatingTableProps = Pick<RepeatingActionsProps, "can"> & {
  items: RepeatingExpense[];
  texts: RepeatingTexts;
  t: AdminMessages["list"];
};
