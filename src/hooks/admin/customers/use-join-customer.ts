"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";

import { useAdminAction } from "@/hooks/admin/common/use-admin-action";
import { useDisclosure } from "@/hooks/common/use-disclosure";
import { useLazyZodResolver } from "@/hooks/form/use-lazy-zod-resolver";
import { loadJoinFormSchema } from "@/lib/admin/form-loaders/work";
import { toBdPhone } from "@/lib/auth/to-bd-phone";
import type {
  JoinFormValues,
  JoinPreview,
  PrivacyProps,
} from "@/types/admin/privacy";

const service = () => import("@/services/admin/customer-privacy");

// First the other record is shown, then the two become one.
export function useJoinCustomer({ customer, t, ui }: PrivacyProps) {
  const { id, version } = customer;
  const dialog = useDisclosure();
  const action = useAdminAction({ problems: t.problems, ui });
  const [other, setOther] = useState<JoinPreview | null>(null);
  const form = useForm<JoinFormValues>({
    resolver: useLazyZodResolver(loadJoinFormSchema, t.errors),
    defaultValues: { phone: "" },
  });
  const show = ({ phone: typed }: JoinFormValues) => {
    const phone = toBdPhone(typed);
    if (!phone) return;
    action.run(
      async () => {
        const result = await (await service()).previewJoin(id, phone);
        if (result.ok) setOther(result.data);
        return result;
      },
      undefined,
      false,
    );
  };
  const join = (found: JoinPreview) =>
    action.run(async (key) => {
      const body = {
        otherId: found.id,
        otherVersion: found.version,
        version,
      };
      return (await service()).joinCustomers(id, body, key);
    }, dialog.onClose);
  return {
    dialog,
    action,
    form,
    other,
    open: () => {
      form.reset();
      action.clear();
      setOther(null);
      dialog.onOpen();
    },
    onSubmit: (values: JoinFormValues) => (other ? join(other) : show(values)),
  };
}
