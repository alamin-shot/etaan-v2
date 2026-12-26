"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";

import { useAdminAction } from "@/hooks/admin/common/use-admin-action";
import { useLazyZodResolver } from "@/hooks/form/use-lazy-zod-resolver";
import { loadPasswordFormSchema } from "@/lib/admin/form-loaders/office";
import type { PasswordFormProps } from "@/types/components/pages/admin-account";
import type { PasswordFormValues } from "@/types/forms/admin-office";

const service = () => import("@/services/admin/account");
const EMPTY: PasswordFormValues = { current: "", password: "" };

// Changes the own password. Both fields are emptied afterwards; nothing of them is kept.
export function usePasswordForm({ t, ui }: PasswordFormProps) {
  const action = useAdminAction({ problems: t.problems, ui });
  const [done, setDone] = useState(false);
  const form = useForm<PasswordFormValues>({
    resolver: useLazyZodResolver(loadPasswordFormSchema, t.errors),
    defaultValues: EMPTY,
  });
  const onSubmit = (values: PasswordFormValues) => {
    setDone(false);
    action.run(
      async () => (await service()).changeMyPassword(values),
      () => {
        form.reset(EMPTY);
        setDone(true);
      },
    );
  };
  return { form, action, done, onSubmit };
}
