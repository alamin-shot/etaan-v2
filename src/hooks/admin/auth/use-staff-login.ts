"use client";

import { useForm } from "react-hook-form";

import { useLazyZodResolver } from "@/hooks/form/use-lazy-zod-resolver";
import { loadStaffLoginSchema } from "@/lib/admin/schema-loaders";
import { staffLoginErrorText } from "@/lib/admin/staff-error-text";
import type { StaffLoginText, StaffLoginValues } from "@/types/forms/admin";
import type { StaffLoginState } from "@/types/hooks/admin";

const service = () => import("@/services/admin/staff-auth");

// Staff sign-in, step 1 (plan 16 §1): email + password → the 2FA page, keeping returnTo.
// A full page load, so the new `adm_2fa` cookie is in place before the page is checked.
export function useStaffLogin(
  t: StaffLoginText,
  twoFactorUrl: string,
  demoPassword: string | null,
): StaffLoginState {
  const resolver = useLazyZodResolver(loadStaffLoginSchema, t);
  const form = useForm<StaffLoginValues>({
    resolver,
    defaultValues: { email: "", password: "" },
  });
  return {
    form,
    onSubmit: async (values) => {
      const result = await (await service()).staffLogin(values);
      if (!result.ok) {
        return form.setError("root", {
          message: staffLoginErrorText(result.error, t),
        });
      }
      window.location.replace(twoFactorUrl);
    },
    fillDemo: (email) => {
      form.setValue("email", email);
      if (demoPassword) form.setValue("password", demoPassword);
      form.setFocus("password");
    },
  };
}
