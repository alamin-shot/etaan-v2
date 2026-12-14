"use client";

import { useId } from "react";

import { useRangeFill } from "@/hooks/common/use-range-fill";
import { cn } from "@/lib/cn";
import type { SliderProps } from "@/types/components/ui/slider";

// Single-value slider on a native range input (keyboard and screen readers built in).
export function Slider({
  label,
  min,
  max,
  step = 1,
  value,
  onChange,
  formatValue = String,
  disabled,
  className,
}: SliderProps) {
  const id = useId();
  const trackRef = useRangeFill(min, max, min, value);

  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <div className="flex items-baseline justify-between text-sm">
        <label htmlFor={id} className="font-medium">
          {label}
        </label>
        <output htmlFor={id} className="tabular-nums">
          {formatValue(value)}
        </output>
      </div>
      <div ref={trackRef} className="ui-range-track">
        <input
          id={id}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          disabled={disabled}
          aria-valuetext={formatValue(value)}
          onChange={(event) => onChange(Number(event.target.value))}
          className="ui-range"
        />
      </div>
    </div>
  );
}
