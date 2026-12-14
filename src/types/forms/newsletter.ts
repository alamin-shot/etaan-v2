import type { ComponentType, ReactNode, RefObject } from "react";
import type { z } from "zod";
import type { SubmitHandler, UseFormReturn } from "react-hook-form";

import type { createNewsletterSchema } from "@/validations/newsletter-schema";
import type { Locale } from "@/types/i18n/locale";

export type NewsletterSchemaMessages = { invalidEmail: string };

// Texts under the field after a submit (D-213 copy).
export type NewsletterMessages = NewsletterSchemaMessages & {
  success: string;
  rateLimited: string;
  failed: string;
  loading: string;
};

export type NewsletterValues = z.infer<
  ReturnType<typeof createNewsletterSchema>
>;

export type NewsletterStatus = "idle" | "success" | "rate_limited" | "failed";

export type NewsletterFormState = {
  form: UseFormReturn<NewsletterValues>;
  onSubmit: SubmitHandler<NewsletterValues>;
  status: NewsletterStatus;
  submitting: boolean;
};

export type NewsletterFormProps = {
  title: string;
  text: string;
  emailLabel: string;
  submitLabel: string;
  locale: Locale;
  messages: NewsletterMessages;
};

// What the visitor already did in the plain form when the real one takes its place.
export type NewsletterHandoff = {
  email: string;
  focused: boolean;
  submitted: boolean;
};

export type NewsletterFormLiveProps = NewsletterFormProps & {
  handoff: NewsletterHandoff;
};

export type NewsletterLoader = {
  ref: RefObject<HTMLDivElement | null>;
  live: {
    Form: ComponentType<NewsletterFormLiveProps>;
    handoff: NewsletterHandoff;
  } | null;
  onPlainSubmit: () => void;
  submitting: boolean;
  failed: boolean;
};

export type NewsletterFieldsProps = Pick<
  NewsletterFormProps,
  "title" | "text" | "submitLabel" | "messages"
> & {
  /** The email field. */
  children: ReactNode;
  status: NewsletterStatus;
  submitting: boolean;
};
