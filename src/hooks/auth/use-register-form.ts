"use client";

import { useForm } from "react-hook-form";

import { useLazyZodResolver } from "@/hooks/form/use-lazy-zod-resolver";
import { authErrorText, passwordErrorText } from "@/lib/auth/auth-error-text";
import { toBdPhone } from "@/lib/auth/to-bd-phone";
import { loadRegisterSchema } from "@/lib/auth/schema-loaders";
import type { RegisterRequest } from "@/types/api/auth";
import type { AppError } from "@/types/api/result";
import type { AuthMessages, RegisterValues } from "@/types/forms/auth";

const EMPTY: RegisterValues = {
  firstName: "",
  lastName: "",
  contact: "email",
  email: "",
  phone: "",
  password: "",
  acceptTerms: false,
};

// The register form: values → contract body (exactly one of email or phone, D-237), error texts.
export function useRegisterFields(t: AuthMessages) {
  const resolver = useLazyZodResolver(loadRegisterSchema, t);
  const form = useForm<RegisterValues>({ resolver, defaultValues: EMPTY });
  const toRequest = (values: RegisterValues): RegisterRequest => {
    const base = {
      firstName: values.firstName.trim(),
      lastName: values.lastName.trim(),
      password: values.password,
      acceptTerms: values.acceptTerms,
    };
    return values.contact === "email"
      ? { ...base, email: values.email.trim() }
      : { ...base, phone: toBdPhone(values.phone) ?? "" };
  };
  const showError = (error: AppError) => {
    const passwordText = passwordErrorText(error, t);
    if (passwordText)
      return form.setError("password", { message: passwordText });
    if (error.code === "TERMS_NOT_ACCEPTED") {
      return form.setError("acceptTerms", { message: t.termsRequired });
    }
    form.setError("root", { message: authErrorText(error, t) });
  };
  return { form, toRequest, showError };
}
