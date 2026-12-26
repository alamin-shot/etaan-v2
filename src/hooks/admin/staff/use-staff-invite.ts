"use client";

import { useForm } from "react-hook-form";

import { useAdminAction } from "@/hooks/admin/common/use-admin-action";
import { useLazyZodResolver } from "@/hooks/form/use-lazy-zod-resolver";
import { loadStaffInviteSchema } from "@/lib/admin/form-loaders/staff";
import type { StaffInviteDialogProps } from "@/types/components/pages/admin-staff";
import type { StaffInviteValues } from "@/types/forms/admin-staff";

const service = () => import("@/services/admin/staff-accounts");

// "Invite someone": the backend sends the email.
export function useStaffInvite({ t, ui, onClose }: StaffInviteDialogProps) {
  const action = useAdminAction({ problems: t.problems, ui });
  const form = useForm<StaffInviteValues>({
    resolver: useLazyZodResolver(loadStaffInviteSchema, t.errors),
    defaultValues: { name: "", email: "", role: "" },
  });
  return {
    form,
    action,
    onSubmit: (values: StaffInviteValues) =>
      action.run(
        async (key) => (await service()).inviteStaff(values, key),
        onClose,
      ),
  };
}
