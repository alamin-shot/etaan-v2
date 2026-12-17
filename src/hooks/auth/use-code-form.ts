"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";

import { useLazyZodResolver } from "@/hooks/form/use-lazy-zod-resolver";
import { authErrorText } from "@/lib/auth/auth-error-text";
import { loadCodeSchema } from "@/lib/auth/schema-loaders";
import type { AppError } from "@/types/api/result";
import type { AuthMessages, CodeFormValues } from "@/types/forms/auth";

// The 6-digit code form ("Keep me signed in" on by default, D-237) and its error texts. When the
// code step opens (`phone` set), focus moves to the code field: the button that was focused is gone.
export function useCodeForm(t: AuthMessages, phone: string | null) {
  const resolver = useLazyZodResolver(loadCodeSchema, t);
  const form = useForm<CodeFormValues>({
    resolver,
    defaultValues: { code: "", remember: true },
  });
  const { setFocus } = form;
  useEffect(() => {
    if (phone) setFocus("code");
  }, [phone, setFocus]);
  const showError = (error: AppError) => {
    if (error.code === "OTP_INCORRECT") {
      return form.setError("code", { message: t.codeWrong });
    }
    if (error.code === "OTP_INVALIDATED") {
      return form.setError("code", { message: t.codeTooMany });
    }
    form.setError("root", { message: authErrorText(error, t) });
  };
  return { form, showError };
}
