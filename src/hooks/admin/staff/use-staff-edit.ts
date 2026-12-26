"use client";

import { useForm } from "react-hook-form";

import { useAdminAction } from "@/hooks/admin/common/use-admin-action";
import { useLazyZodResolver } from "@/hooks/form/use-lazy-zod-resolver";
import { loadStaffEditSchema } from "@/lib/admin/form-loaders/staff";
import type { StaffEditDialogProps } from "@/types/components/pages/admin-staff";
import type { StaffEditValues } from "@/types/forms/admin-staff";

const service = () => import("@/services/admin/staff-accounts");

// Name, role and "may sign in" of one person. An invited person counts as switched on.
export function useStaffEdit({ row, t, ui, onClose }: StaffEditDialogProps) {
  const action = useAdminAction({ problems: t.problems, ui });
  const form = useForm<StaffEditValues>({
    resolver: useLazyZodResolver(loadStaffEditSchema, t.errors),
    defaultValues: {
      name: row.name,
      role: row.role,
      active: row.status !== "inactive",
    },
  });
  return {
    form,
    action,
    onSubmit: (values: StaffEditValues) => {
      const body = { ...values, version: row.version };
      action.run(
        async () => (await service()).updateStaff(row.id, body),
        onClose,
      );
    },
  };
}
