import { AdminIcon } from "./AdminIcon";
import { cn } from "@/lib/cn";
import type { StepLineProps } from "@/types/components/shared/admin-steps";

const DOT = {
  done: "border-primary bg-primary text-on-primary",
  current: "border-primary bg-bg text-accent ring-4 ring-accent-soft",
  todo: "border-border-strong bg-bg text-transparent",
  problem: "border-danger bg-bg text-danger",
};

// How far something is, in one row (D-310): done steps are ticked, the step it is at is marked.
export function StepLine({ label, steps }: StepLineProps) {
  return (
    <ol aria-label={label} className="flex">
      {steps.map(({ id, label: text, note, state, now }) => (
        <li
          key={id}
          aria-current={now ? "step" : undefined}
          className={cn(
            "relative flex min-w-0 flex-1 flex-col items-center gap-2 px-1 text-center text-xs",
            "before:absolute before:-start-1/2 before:top-3.5 before:h-0.5 before:w-full first:before:hidden",
            state === "todo" ? "before:bg-border" : "before:bg-primary",
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              "relative flex size-7 items-center justify-center rounded-full border-2",
              DOT[state],
            )}
          >
            <AdminIcon
              name={state === "problem" ? "warning" : "check"}
              size={16}
            />
          </span>
          <span
            className={cn(
              now ? "font-semibold" : "text-fg-muted",
              "break-words",
            )}
          >
            {text}
          </span>
          {note ? <span className="text-fg-muted">{note}</span> : null}
        </li>
      ))}
    </ol>
  );
}
