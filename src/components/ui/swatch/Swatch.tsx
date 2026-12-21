import { useId } from "react";

import { SwatchColour } from "./SwatchColour";
import { VisuallyHidden } from "@/components/ui/visually-hidden";
import { cn } from "@/lib/cn";
import type { SwatchProps } from "@/types/components/ui/choice";

// One choice in a colour or size picker (a radio); "pill" = round size button (size guide, D-221).
// Sold out stays selectable and is struck through (D-033, D-170).
export function Swatch({
  id,
  variant = "size",
  label,
  colour,
  soldOut = false,
  soldOutLabel,
  className,
  ...inputProps
}: SwatchProps) {
  const autoId = useId();
  const inputId = id ?? autoId;

  return (
    <label
      htmlFor={inputId}
      className={cn("relative inline-flex cursor-pointer", className)}
    >
      <input
        id={inputId}
        type="radio"
        className="peer sr-only"
        {...inputProps}
      />
      {variant === "colour" ? (
        <SwatchColour colour={colour} soldOut={soldOut} />
      ) : (
        <span
          className={cn(
            "flex h-11 min-w-11 items-center justify-center border border-border px-3 text-sm font-medium",
            "peer-checked:border-primary peer-checked:bg-primary peer-checked:text-on-primary",
            "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-focus",
            variant === "pill" ? "rounded-full" : "rounded-control",
            soldOut && "text-fg-muted line-through",
          )}
        >
          {label}
        </span>
      )}
      {variant === "colour" ? <VisuallyHidden>{label}</VisuallyHidden> : null}
      {soldOut && soldOutLabel ? (
        <VisuallyHidden>, {soldOutLabel}</VisuallyHidden>
      ) : null}
    </label>
  );
}
