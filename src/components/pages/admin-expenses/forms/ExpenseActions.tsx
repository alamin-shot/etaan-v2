"use client";

import { ExpenseForm } from "./ExpenseForm";
import { ConfirmAction } from "@/components/shared/admin/editor/ConfirmAction";
import type { ExpenseActionsProps } from "@/types/components/pages/admin-expenses";

const service = () => import("@/services/admin/expenses");

// Change and delete, each only for roles that may.
export function ExpenseActions({ can, ...props }: ExpenseActionsProps) {
  const { expense, t, ui } = props;
  return (
    <div className="flex flex-wrap justify-end gap-2">
      {can.edit ? <ExpenseForm key={expense.version} {...props} /> : null}
      {can.delete ? (
        <ConfirmAction
          {...t.delete}
          work={async () => (await service()).deleteExpense(expense.id)}
          problems={{}}
          ui={ui}
        />
      ) : null}
    </div>
  );
}
