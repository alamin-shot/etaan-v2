import { Radio } from "./Radio";
import { cn } from "@/lib/cn";
import type { RadioGroupProps } from "@/types/components/ui/choice";

// fieldset + legend gives the group its name; arrow keys move between options natively.
export function RadioGroup({
  name,
  legend,
  options,
  value,
  onChange,
  variant = "default",
  error,
  hideLegend = false,
  className,
}: RadioGroupProps) {
  const errorId = error ? `${name}-error` : undefined;

  return (
    <fieldset
      aria-describedby={errorId}
      className={cn("flex flex-col", className)}
    >
      <legend
        className={cn("mb-1 text-sm font-medium", hideLegend && "sr-only")}
      >
        {legend}
      </legend>
      <div className={cn("flex flex-col", variant === "cards" && "gap-2")}>
        {options.map((option) => (
          <Radio
            key={option.value}
            name={name}
            value={option.value}
            label={option.label}
            description={option.description}
            disabled={option.disabled}
            variant={variant}
            checked={value === undefined ? undefined : value === option.value}
            onChange={onChange ? () => onChange(option.value) : undefined}
            readOnly={value !== undefined && !onChange}
          />
        ))}
      </div>
      {error ? (
        <p id={errorId} className="mt-1 text-xs text-danger">
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}
