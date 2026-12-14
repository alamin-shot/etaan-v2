"use client";

import { useId } from "react";

import { useRangeFill } from "@/hooks/common/use-range-fill";
import { cn } from "@/lib/cn";
import type { RangeSliderProps } from "@/types/components/ui/slider";

// Two native range inputs on one track (price filter). The thumbs can never cross.
export function RangeSlider(props: RangeSliderProps) {
  const {
    label,
    min,
    max,
    step = 1,
    value,
    onChange,
    formatValue = String,
    thumbLabels,
  } = props;
  const id = useId();
  const [low, high] = value;
  const trackRef = useRangeFill(min, max, low, high);

  return (
    <fieldset
      disabled={props.disabled}
      className={cn("flex flex-col gap-1", props.className)}
    >
      <legend className="flex w-full items-baseline justify-between text-sm">
        <span className="font-medium">{label}</span>
      </legend>
      <p
        id={`${id}-out`}
        aria-hidden="true"
        className="self-end text-sm tabular-nums"
      >
        {formatValue(low)} – {formatValue(high)}
      </p>
      <div ref={trackRef} className="ui-range-track">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={low}
          aria-label={thumbLabels.min}
          aria-valuetext={formatValue(low)}
          onChange={(event) =>
            onChange([Math.min(Number(event.target.value), high), high])
          }
          className="ui-range"
        />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={high}
          aria-label={thumbLabels.max}
          aria-valuetext={formatValue(high)}
          onChange={(event) =>
            onChange([low, Math.max(Number(event.target.value), low)])
          }
          className="ui-range"
        />
      </div>
    </fieldset>
  );
}
