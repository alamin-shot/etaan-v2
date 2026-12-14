"use client";

import { NewsletterFields } from "./NewsletterFields";
import { Input } from "@/components/ui/input";
import { useNewsletterLoader } from "@/hooks/newsletter/use-newsletter-loader";
import type { NewsletterFormProps } from "@/types/forms/newsletter";

// Footer sign-up (D-145, D-213). It is on every page, so the HTML has a plain form that looks the
// same, and the react-hook-form one takes over when the footer comes near (D-222). Whatever was typed
// or submitted in between is handed over.
export function NewsletterForm(props: NewsletterFormProps) {
  const { ref, live, onPlainSubmit, submitting, failed } =
    useNewsletterLoader();
  return (
    <div ref={ref}>
      {live ? (
        <live.Form {...props} handoff={live.handoff} />
      ) : (
        <form
          noValidate
          method="post"
          aria-label={props.title}
          onSubmit={(event) => {
            event.preventDefault();
            onPlainSubmit();
          }}
          className="flex max-w-md flex-col gap-4"
        >
          <NewsletterFields
            {...props}
            status={failed ? "failed" : "idle"}
            submitting={submitting}
          >
            <Input
              name="email"
              type="email"
              autoComplete="email"
              label={props.emailLabel}
              className="flex-1"
            />
          </NewsletterFields>
        </form>
      )}
    </div>
  );
}
