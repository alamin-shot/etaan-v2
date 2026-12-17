"use client";

import { useForm } from "react-hook-form";

import { useLazyZodResolver } from "@/hooks/form/use-lazy-zod-resolver";
import { authErrorText } from "@/lib/auth/auth-error-text";
import { loadContactSchema } from "@/lib/auth/schema-loaders";
import type { AppError } from "@/types/api/result";
import type { OtpChannel } from "@/types/api/auth";
import type { AuthMessages, ContactFormValues } from "@/types/forms/auth";

// Where the code goes: the channel tabs (phone first, D-240) and the number or email, plus the
// error texts (422 = the server refused the number or email; 409 = in use, D-247). `channel` = the
// first one shown (SMS on /login; fixed when adding one on /account).
export function useContactForm(t: AuthMessages, channel: OtpChannel = "sms") {
  const resolver = useLazyZodResolver(loadContactSchema, t);
  const form = useForm<ContactFormValues>({
    resolver,
    defaultValues: { channel, phone: "", email: "" },
  });
  const showError = (error: AppError) => {
    const sms = form.getValues("channel") === "sms";
    if (error.code === "CONTACT_IN_USE") {
      return form.setError(sms ? "phone" : "email", {
        message: t.contactInUse,
      });
    }
    if (error.status !== 422) {
      return form.setError("root", { message: authErrorText(error, t) });
    }
    form.setError(sms ? "phone" : "email", {
      message: sms ? t.phoneInvalid : t.emailInvalid,
    });
  };
  return { form, showError };
}
