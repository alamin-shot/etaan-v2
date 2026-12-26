"use client";

import { CUSTOMER_LIMITS } from "@/constants/admin/customers";
import { useAdminAction } from "@/hooks/admin/common/use-admin-action";
import { useTextForm } from "@/hooks/admin/common/use-text-form";
import { useDisclosure } from "@/hooks/common/use-disclosure";
import type { CustomerActionProps } from "@/types/components/pages/admin-customer";
import type { TextFormValues } from "@/types/forms/admin-text";

const service = () => import("@/services/admin/customers");

// Refuse a number's orders (with a reason) or allow them again.
export function useCustomerBlock({ customer, t, ui }: CustomerActionProps) {
  const { id, version } = customer;
  const dialog = useDisclosure();
  const action = useAdminAction({ problems: {}, ui });
  const form = useTextForm({
    max: CUSTOMER_LIMITS.reason,
    message: t.errors.reason,
  });
  const save = async (blocked: boolean, reason: string) =>
    (await service()).blockCustomer(id, { blocked, reason, version });
  return {
    dialog,
    form,
    action,
    onSubmit: ({ text }: TextFormValues) =>
      action.run(() => save(true, text), dialog.onClose),
    unblock: () => save(false, ""),
  };
}
