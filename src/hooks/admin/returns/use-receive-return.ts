"use client";

import { useForm } from "react-hook-form";

import { useAdminAction } from "@/hooks/admin/common/use-admin-action";
import { useDisclosure } from "@/hooks/common/use-disclosure";
import type { ReturnActionsProps } from "@/types/components/pages/admin-return";
import type { ReceiveFormValues } from "@/types/forms/admin-return";

const service = () => import("@/services/admin/returns");

// The parcel is here: staff tick which pieces can be sold again.
export function useReceiveReturn({ item, t, ui }: ReturnActionsProps) {
  const { id, version, lines } = item;
  const dialog = useDisclosure();
  const action = useAdminAction({ problems: t.problems, ui });
  const form = useForm<ReceiveFormValues>({
    defaultValues: {
      lines: lines.map(({ lineId }) => ({ lineId, restock: false })),
    },
  });
  return {
    dialog,
    action,
    form,
    onSubmit: (values: ReceiveFormValues) =>
      action.run(
        async () => (await service()).receiveReturn(id, { ...values, version }),
        dialog.onClose,
      ),
  };
}
