import { cn } from "@/lib/cn";
import type { SegmentedControlProps } from "@/types/components/ui/segmented";

// A few choices side by side with one active (theme, density…). Stateless: value in, onChange out.
export function SegmentedControl<T extends string>({
  label,
  options,
  value,
  onChange,
  iconsOnly = false,
  className,
}: SegmentedControlProps<T>) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        "flex rounded-control border border-border bg-bg-subtle p-0.5",
        className,
      )}
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          aria-label={iconsOnly ? option.label : undefined}
          title={iconsOnly ? option.label : undefined}
          onClick={() => onChange(option.value)}
          className={cn(
            "flex min-h-11 min-w-11 flex-auto items-center justify-center gap-2 rounded-control px-2 text-sm whitespace-nowrap text-fg-muted",
            "transition-colors duration-(--duration-fast) hover:text-fg",
            "aria-pressed:bg-accent-soft aria-pressed:font-medium aria-pressed:text-accent",
            iconsOnly ? "px-0 lg:min-h-9 lg:min-w-9" : "sm:px-3",
          )}
        >
          {option.icon}
          {iconsOnly ? null : option.label}
        </button>
      ))}
    </div>
  );
}
