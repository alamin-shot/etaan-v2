"use client";

import { useEffect, useMemo, useRef } from "react";
import { useForm } from "react-hook-form";

import { lazyResolver } from "@/lib/form/lazy-resolver";
import type {
  NewsletterFormState,
  NewsletterHandoff,
  NewsletterMessages,
  NewsletterValues,
} from "@/types/forms/newsletter";
import type { Locale } from "@/types/i18n/locale";

// Footer sign-up: validate, send, and keep the outcome in react-hook-form state (no extra store:
// the result belongs to this one form). Success clears the field; the email is never kept.
// The form is on every page, so validation and HTTP code load only when it is used (D-221).
export function useNewsletterForm(
  messages: NewsletterMessages,
  locale: Locale,
  handoff: NewsletterHandoff,
): NewsletterFormState {
  const resolver = useMemo(
    () =>
      lazyResolver<NewsletterValues>(async () => {
        const [{ zodResolver }, { createNewsletterSchema }] = await Promise.all(
          [
            import("@hookform/resolvers/zod"),
            import("@/validations/newsletter-schema"),
          ],
        );
        return zodResolver(createNewsletterSchema(messages));
      }),
    [messages],
  );
  const form = useForm<NewsletterValues>({
    resolver,
    defaultValues: { email: handoff.email },
    mode: "onBlur",
  });
  const onSubmit = async ({ email }: NewsletterValues) => {
    const service = await import("@/services/newsletter/subscribe").catch(
      () => null,
    );
    if (!service) return form.setError("root", { type: "failed" });
    const result = await service.subscribeToNewsletter({ email, locale });
    // Clear the field (not reset(): that would also clear the success state shown below it).
    if (result.ok) return form.setValue("email", "");
    if (result.error.fieldErrors?.email) {
      return form.setError("email", { message: messages.invalidEmail });
    }
    form.setError("root", {
      type: result.error.code === "RATE_LIMITED" ? "rate_limited" : "failed",
    });
  };
  // Continue where the plain form stopped: keep the focus, and finish a submit already made.
  const resume = useRef<(() => void) | null>(() => {
    if (handoff.focused) form.setFocus("email");
    if (handoff.submitted) void form.handleSubmit(onSubmit)();
  });
  useEffect(() => {
    resume.current?.();
    resume.current = null;
  }, []);
  const { isSubmitSuccessful, isSubmitting, errors } = form.formState;
  const rootType = errors.root?.type;
  const status =
    rootType === "rate_limited" || rootType === "failed"
      ? rootType
      : isSubmitSuccessful
        ? "success"
        : "idle";
  return { form, onSubmit, status, submitting: isSubmitting };
}
