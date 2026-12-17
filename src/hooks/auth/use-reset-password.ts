"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";

import { useLazyZodResolver } from "@/hooks/form/use-lazy-zod-resolver";
import { authErrorText, passwordErrorText } from "@/lib/auth/auth-error-text";
import { readLinkToken } from "@/lib/auth/read-link-token";
import { loadNewPasswordSchema } from "@/lib/auth/schema-loaders";
import type { AuthMessages, NewPasswordValues } from "@/types/forms/auth";
import type { EmailFormState } from "@/types/hooks/auth";

// Set a new password from the emailed link. Success → login with the "Password changed" notice
// (D-237); a used or expired link → the "Send a new link" state.
export function useResetPassword(
  t: AuthMessages,
): EmailFormState<NewPasswordValues> & { linkInvalid: boolean } {
  const resolver = useLazyZodResolver(loadNewPasswordSchema, t);
  const form = useForm<NewPasswordValues>({
    resolver,
    defaultValues: { password: "" },
  });
  const [linkInvalid, setLinkInvalid] = useState(false);
  return {
    form,
    linkInvalid,
    onSubmit: async ({ password }) => {
      const token = readLinkToken(window.location.search);
      if (!token) return setLinkInvalid(true);
      const { resetPassword } = await import("@/services/auth/account-actions");
      const result = await resetPassword({ token, password });
      if (result.ok)
        return window.location.replace("/login?reason=password-reset");
      if (result.error.code === "TOKEN_INVALID") return setLinkInvalid(true);
      const fieldText = passwordErrorText(result.error, t);
      if (fieldText) return form.setError("password", { message: fieldText });
      form.setError("root", { message: authErrorText(result.error, t) });
    },
  };
}
