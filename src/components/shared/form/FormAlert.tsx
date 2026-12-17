import { cn } from "@/lib/cn";
import type { FormAlertProps } from "@/types/components/shared/form";

// The message line of a form: errors are announced at once (alert), other news politely (status).
export function FormAlert({ tone, children, className }: FormAlertProps) {
  return (
    <p
      role={tone === "error" ? "alert" : "status"}
      className={cn(
        "text-sm",
        tone === "error" ? "text-danger" : "text-fg",
        className,
      )}
    >
      {children}
    </p>
  );
}
