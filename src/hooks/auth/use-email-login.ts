"use client";

import { useForm } from "react-hook-form";

import { useAfterLogin } from "@/hooks/auth/use-after-login";
import { useLazyZodResolver } from "@/hooks/form/use-lazy-zod-resolver";
import { authErrorText } from "@/lib/auth/auth-error-text";
import { loadEmailLoginSchema } from "@/lib/auth/schema-loaders";
import type { AuthMessages, EmailLoginValues } from "@/types/forms/auth";
import type { EmailFormState } from "@/types/hooks/auth";

// Email + password sign-in (under "Other ways to sign in", D-230). One message for every wrong
// detail (no enumeration); an unconfirmed email is told only after a correct password (D-237).
export function useEmailLogin(
  t: AuthMessages,
): EmailFormState<EmailLoginValues> {
  const resolver = useLazyZodResolver(loadEmailLoginSchema, t);
  const form = useForm<EmailLoginValues>({
    resolver,
    defaultValues: { email: "", password: "", remember: true },
  });
  const afterLogin = useAfterLogin();
  return {
    form,
    onSubmit: async (values) => {
      const { loginWithPassword } = await import("@/services/auth/login");
      const result = await loginWithPassword(values);
      if (result.ok) return afterLogin(result.data.user);
      const message =
        result.error.code === "UNAUTHENTICATED"
          ? t.loginWrong
          : result.error.code === "EMAIL_NOT_VERIFIED"
            ? t.emailNotConfirmed
            : authErrorText(result.error, t);
      form.setError("root", { message });
    },
  };
}
