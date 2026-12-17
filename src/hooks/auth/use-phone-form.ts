"use client";

import { useForm } from "react-hook-form";

import { useLazyZodResolver } from "@/hooks/form/use-lazy-zod-resolver";
import { authErrorText } from "@/lib/auth/auth-error-text";
import { loadPhoneSchema } from "@/lib/auth/schema-loaders";
import type { AppError } from "@/types/api/result";
import type { AuthMessages, PhoneFormValues } from "@/types/forms/auth";

// The mobile-number form and its error texts (422 = the number was refused).
export function usePhoneForm(t: AuthMessages) {
  const resolver = useLazyZodResolver(loadPhoneSchema, t);
  const form = useForm<PhoneFormValues>({
    resolver,
    defaultValues: { phone: "" },
  });
  const showError = (error: AppError) =>
    error.status === 422
      ? form.setError("phone", { message: t.phoneInvalid })
      : form.setError("root", { message: authErrorText(error, t) });
  return { form, showError };
}
