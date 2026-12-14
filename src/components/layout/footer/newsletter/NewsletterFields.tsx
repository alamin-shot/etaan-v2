import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import type { NewsletterFieldsProps } from "@/types/forms/newsletter";

// The look of the sign-up, shared by the plain form in the HTML and the real one. The outcome is read
// out by screen readers (role="status").
export function NewsletterFields({
  title,
  text,
  submitLabel,
  messages,
  children,
  status,
  submitting,
}: NewsletterFieldsProps) {
  const outcome = {
    idle: "",
    success: messages.success,
    rate_limited: messages.rateLimited,
    failed: messages.failed,
  }[status];
  return (
    <>
      <h2 className="text-lg font-bold">{title}</h2>
      <p className="text-sm text-fg-muted">{text}</p>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start">
        {children}
        <Button
          type="submit"
          loading={submitting}
          loadingLabel={messages.loading}
          className="shrink-0 sm:mt-6.5"
        >
          {submitLabel}
        </Button>
      </div>
      <p
        role="status"
        aria-live="polite"
        className={cn(
          "min-h-5 text-sm",
          status === "success" ? "text-fg" : "text-danger",
        )}
      >
        {outcome}
      </p>
    </>
  );
}
