"use client";

import { RepeatingForm } from "./RepeatingForm";
import { ConfirmAction } from "@/components/shared/admin/editor/ConfirmAction";
import type { RepeatingActionsProps } from "@/types/components/pages/admin-repeating";

const service = () => import("@/services/admin/repeating-expenses");

// Change and delete, each only for roles that may.
export function RepeatingActions({ can, ...props }: RepeatingActionsProps) {
  const { expense, t, ui } = props;
  return (
    <div className="flex flex-wrap justify-end gap-2">
      {can.edit ? <RepeatingForm key={expense.version} {...props} /> : null}
      {can.delete ? (
        <ConfirmAction
          {...t.delete}
          work={async () => (await service()).deleteRepeating(expense.id)}
          problems={{}}
          ui={ui}
        />
      ) : null}
    </div>
  );
}
