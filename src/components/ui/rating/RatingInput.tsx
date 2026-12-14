import { useId } from "react";

import { Star } from "./Star";
import { cn } from "@/lib/cn";
import type { RatingInputProps } from "@/types/components/ui/rating";

// Star picker as a native radio group: arrow keys work, each star is named ("4 stars").
export function RatingInput({
  name,
  legend,
  value,
  onChange,
  max = 5,
  starLabel,
  className,
}: RatingInputProps) {
  const baseId = useId();

  return (
    <fieldset className={cn("flex flex-col gap-2", className)}>
      <legend className="text-sm font-medium">{legend}</legend>
      <div className="flex">
        {Array.from({ length: max }, (_, i) => {
          const n = i + 1;
          const id = `${baseId}-${n}`;
          return (
            <label
              key={n}
              htmlFor={id}
              className="relative flex size-11 cursor-pointer items-center justify-center"
            >
              <input
                id={id}
                type="radio"
                name={name}
                value={n}
                checked={value === n}
                onChange={() => onChange(n)}
                aria-label={starLabel(n)}
                className="peer sr-only"
              />
              <span className="peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-focus">
                <Star
                  fill={value !== undefined && n <= value ? "full" : "empty"}
                  size={24}
                />
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
