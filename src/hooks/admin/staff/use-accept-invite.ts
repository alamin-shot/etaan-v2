"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";

import { useLazyZodResolver } from "@/hooks/form/use-lazy-zod-resolver";
import { loadAcceptInviteSchema } from "@/lib/admin/form-loaders/staff";
import { problemText } from "@/lib/admin/problem-text";
import type { AcceptInviteFormProps } from "@/types/components/pages/admin-staff";
import type { AcceptInviteValues } from "@/types/forms/admin-staff";

const service = () => import("@/services/admin/staff-accounts");

// The invited person's first password. The token stays in the address; nothing is stored.
export function useAcceptInvite({ token, t }: AcceptInviteFormProps) {
  const [done, setDone] = useState(false);
  const form = useForm<AcceptInviteValues>({
    resolver: useLazyZodResolver(loadAcceptInviteSchema, t.errors),
    defaultValues: { password: "" },
  });
  return {
    form,
    done,
    onSubmit: async ({ password }: AcceptInviteValues) => {
      const result = await (await service()).acceptInvite({ token, password });
      if (result.ok) return setDone(true);
      const texts = { ...t.problems, RATE_LIMITED: t.errors.tooMany };
      const message = problemText(
        result.error,
        texts,
        t.problems.INVITE_INVALID,
      );
      const field =
        result.error.code === "PASSWORD_COMMON" ? "password" : "root";
      form.setError(field, { message });
    },
  };
}
