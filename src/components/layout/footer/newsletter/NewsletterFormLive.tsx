"use client";

import { NewsletterFields } from "./NewsletterFields";
import { Form, TextField } from "@/components/shared/form";
import { useNewsletterForm } from "@/hooks/newsletter/use-newsletter-form";
import type { NewsletterFormLiveProps } from "@/types/forms/newsletter";

// The real sign-up form (react-hook-form). Loaded by NewsletterForm when it is nearly on screen.
export function NewsletterFormLive({
  handoff,
  locale,
  emailLabel,
  ...fields
}: NewsletterFormLiveProps) {
  const { form, onSubmit, status, submitting } = useNewsletterForm(
    fields.messages,
    locale,
    handoff,
  );
  return (
    <Form
      form={form}
      onSubmit={onSubmit}
      aria-label={fields.title}
      className="flex max-w-md flex-col gap-4"
    >
      <NewsletterFields {...fields} status={status} submitting={submitting}>
        <TextField
          name="email"
          type="email"
          autoComplete="email"
          label={emailLabel}
          className="flex-1"
        />
      </NewsletterFields>
    </Form>
  );
}
