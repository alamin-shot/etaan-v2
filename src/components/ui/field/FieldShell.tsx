import { Icon } from "@/components/ui/icon";
import { fieldIds } from "@/lib/a11y/field-ids";
import { cn } from "@/lib/cn";
import type { FieldShellProps } from "@/types/components/ui/field";

// Label + control + hint + error, shared by Input, Textarea and Select.
export function FieldShell({
  id,
  label,
  hint,
  error,
  hideLabel = false,
  required = false,
  children,
  className,
}: FieldShellProps) {
  const { hintId, errorId } = fieldIds(id);

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label
        htmlFor={id}
        className={cn("text-sm font-medium", hideLabel && "sr-only")}
      >
        {label}
        {required ? (
          <span aria-hidden="true" className="text-danger">
            {" "}
            *
          </span>
        ) : null}
      </label>
      {children}
      {hint ? (
        <p id={hintId} className="text-xs text-fg-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} className="flex items-center gap-1 text-xs text-danger">
          <Icon name="alert" size={16} />
          {error}
        </p>
      ) : null}
    </div>
  );
}
