"use client";

import { useForm } from "react-hook-form";

import { useAdminAction } from "@/hooks/admin/common/use-admin-action";
import { useAdminSessionStore } from "@/hooks/store/use-admin-session-store";
import { useLazyZodResolver } from "@/hooks/form/use-lazy-zod-resolver";
import { loadProfileFormSchema } from "@/lib/admin/form-loaders/office";
import { selectSetStaff } from "@/store/admin/session/admin-session-selectors";
import type { ProfileFormProps } from "@/types/components/pages/admin-account";
import type { ProfileFormValues } from "@/types/forms/admin-office";

const service = () => import("@/services/admin/account");

// Saves the own name; the menu shows it at once.
export function useProfileForm({ name, t, ui }: ProfileFormProps) {
  const action = useAdminAction({ problems: t.problems, ui });
  const setStaff = useAdminSessionStore(selectSetStaff);
  const form = useForm<ProfileFormValues>({
    resolver: useLazyZodResolver(loadProfileFormSchema, t.errors),
    defaultValues: { name },
  });
  const onSubmit = (values: ProfileFormValues) =>
    action.run(async () => {
      const result = await (await service()).saveMyName(values);
      if (result.ok) setStaff(result.data.staff);
      return result;
    });
  return { form, action, onSubmit };
}
