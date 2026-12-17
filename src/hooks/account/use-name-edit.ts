"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";

import { useAccountUser } from "@/hooks/account/use-account-user";
import { useLazyZodResolver } from "@/hooks/form/use-lazy-zod-resolver";
import { authErrorText } from "@/lib/auth/auth-error-text";
import { loadNameSchema } from "@/lib/auth/schema-loaders";
import type { NameFormValues } from "@/types/forms/account";
import type { AuthMessages } from "@/types/forms/auth";
import type { NameEditState } from "@/types/hooks/account";

const service = () => import("@/services/account/update-profile");

// The name row on /account (D-247): "Edit" opens the form with the current name; "Save" sends it
// (checked again on the server) and shows "Your name is saved."; "Cancel" closes it unchanged.
export function useNameEdit(
  t: AuthMessages,
  current: NameFormValues,
): NameEditState {
  const [open, setOpen] = useState(false);
  const [saved, setSaved] = useState(false);
  const resolver = useLazyZodResolver(loadNameSchema, t);
  const form = useForm<NameFormValues>({ resolver, defaultValues: current });
  const afterChange = useAccountUser();
  return {
    open,
    saved,
    form,
    edit: () => {
      form.reset(current);
      setSaved(false);
      setOpen(true);
    },
    cancel: () => setOpen(false),
    onSave: async (values) => {
      const result = await (await service()).updateProfile(values);
      if (!result.ok) {
        return form.setError("root", {
          message: authErrorText(result.error, t),
        });
      }
      setOpen(false);
      setSaved(true);
      afterChange(result.data.user);
    },
  };
}
