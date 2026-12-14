import { cn } from "@/lib/cn";
import type { ErrorViewProps } from "@/types/components/shared/error-view";

// One error look for error.tsx, global-error.tsx, not-found.tsx and failed page parts (§4.6, §15.3).
// Server-safe: the action (retry button or home link) is passed in by the caller.
export function ErrorView({
  variant = "page",
  title,
  description,
  action,
  className,
}: ErrorViewProps) {
  const Heading = variant === "page" ? "h1" : "h2";
  return (
    <section
      className={cn(
        "flex flex-col items-center gap-4 px-gutter text-center",
        variant === "page" ? "min-h-[60vh] justify-center py-section" : "py-12",
        className,
      )}
    >
      <Heading
        className={cn(
          "font-semibold caps",
          variant === "page" ? "text-2xl" : "text-lg",
        )}
      >
        {title}
      </Heading>
      {description ? (
        <p className="max-w-prose text-fg-muted">{description}</p>
      ) : null}
      {action ? <div className="mt-2">{action}</div> : null}
    </section>
  );
}
