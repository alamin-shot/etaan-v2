import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { IconButton } from "@/components/ui/icon-button";
import type { LoginPromptProps } from "@/types/components/shared/login-prompt";

// Non-blocking login prompt (D-230): never a modal. ✕ or "Not now" dismisses it (Esc too, in
// useLoginPrompt).
export function LoginPrompt({
  title,
  text,
  actionLabel,
  actionHref,
  dismissLabel,
  closeLabel,
  onDismiss,
  children,
}: LoginPromptProps) {
  return (
    <section
      role="status"
      aria-live="polite"
      className="flex items-start gap-3 rounded-control border border-border bg-bg p-4 text-sm"
    >
      <div className="flex flex-1 flex-col gap-3">
        {title && <p className="font-semibold text-fg">{title}</p>}
        <p className="text-fg-muted">{text}</p>
        {children}
        <div className="flex flex-wrap gap-2">
          {actionLabel && actionHref && (
            <Button href={actionHref} size="sm">
              {actionLabel}
            </Button>
          )}
          <Button variant="ghost" size="sm" onClick={onDismiss}>
            {dismissLabel}
          </Button>
        </div>
      </div>
      <IconButton
        label={closeLabel}
        icon={<Icon name="close" />}
        variant="ghost"
        size="sm"
        onClick={onDismiss}
      />
    </section>
  );
}
