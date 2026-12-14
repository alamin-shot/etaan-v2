import { cn } from "@/lib/cn";
import type { SwatchColourProps } from "@/types/components/ui/choice";

// The colour is drawn with an SVG fill attribute (no inline style, §9.3); selected = underline bar.
export function SwatchColour({
  colour = "#000000",
  soldOut,
}: SwatchColourProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex h-11 w-9 flex-col items-center justify-center gap-1.5",
        "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-focus",
        "after:h-0.5 after:w-6 after:bg-transparent peer-checked:after:bg-fg",
      )}
    >
      <svg
        viewBox="0 0 24 24"
        width={24}
        height={24}
        className="border border-border"
      >
        <rect width="24" height="24" fill={colour} />
        {soldOut ? (
          <path d="M0 24L24 0" stroke="currentColor" strokeWidth={1.5} />
        ) : null}
      </svg>
    </span>
  );
}
