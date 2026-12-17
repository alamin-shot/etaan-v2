"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";

import { useLazyZodResolver } from "@/hooks/form/use-lazy-zod-resolver";
import { postAdminMessage } from "@/lib/admin/session/admin-broadcast";
import { loadStaffCodeSchema } from "@/lib/admin/schema-loaders";
import { staffCodeErrorText } from "@/lib/admin/staff-error-text";
import type { StaffCodeText, StaffCodeValues } from "@/types/forms/admin";
import type { TwoFactorState } from "@/types/hooks/admin";

const service = () => import("@/services/admin/staff-auth");

// Staff sign-in, step 2: the authenticator code → signed in → returnTo (a full page load, so
// the console starts from the server's check). Other tabs hear "login" (plan 16 §3).
export function useTwoFactor(
  t: StaffCodeText,
  failed: string,
  returnTo: string,
): TwoFactorState {
  const [ended, setEnded] = useState(false);
  const resolver = useLazyZodResolver(loadStaffCodeSchema, t);
  const form = useForm<StaffCodeValues>({
    resolver,
    defaultValues: { code: "" },
  });
  return {
    form,
    ended,
    onSubmit: async (values) => {
      const result = await (await service()).staffVerify(values);
      if (!result.ok) {
        const outcome = staffCodeErrorText(result.error, t, failed);
        setEnded(outcome.ended);
        form.resetField("code");
        return form.setError("root", { message: outcome.text });
      }
      postAdminMessage("login");
      window.location.replace(returnTo);
    },
  };
}
