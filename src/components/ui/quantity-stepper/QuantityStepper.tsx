import { IconButton } from "@/components/ui/icon-button";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import type { QuantityStepperProps } from "@/types/components/ui/choice";

// − value + ; buttons stop at min and max (max = stock). The value is announced politely.
export function QuantityStepper({
  value,
  min = 1,
  max,
  onChange,
  disabled = false,
  variant = "default",
  labels,
  className,
}: QuantityStepperProps) {
  const size = variant === "compact" ? "sm" : "md";

  return (
    <div
      role="group"
      aria-label={labels.quantity}
      className={cn(
        "inline-flex items-center rounded-control border border-border-strong",
        className,
      )}
    >
      <IconButton
        label={labels.decrease}
        icon={<Icon name="minus" size={16} />}
        size={size}
        disabled={disabled || value <= min}
        onClick={() => onChange(Math.max(min, value - 1))}
      />
      <output
        aria-live="polite"
        className={cn(
          "text-center text-sm font-medium tabular-nums",
          variant === "compact" ? "w-8" : "w-10",
        )}
      >
        {value}
      </output>
      <IconButton
        label={labels.increase}
        icon={<Icon name="plus" size={16} />}
        size={size}
        disabled={disabled || value >= max}
        onClick={() => onChange(Math.min(max, value + 1))}
      />
    </div>
  );
}
