import { useId } from "react";

import { ICON_SHAPES } from "@/constants/ui/icon-shapes";
import type { StarProps } from "@/types/components/ui/rating";

// One star from the icon set; a half star clips the fill with an SVG clipPath (no inline styles).
export function Star({ fill, size }: StarProps) {
  const clipId = useId();
  const [d = ""] = ICON_SHAPES.star.paths;

  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
    >
      {fill === "half" ? (
        <clipPath id={clipId}>
          <rect width="12" height="24" />
        </clipPath>
      ) : null}
      {fill !== "empty" ? (
        <path
          d={d}
          fill="currentColor"
          clipPath={fill === "half" ? `url(#${clipId})` : undefined}
        />
      ) : null}
      <path
        d={d}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinejoin="miter"
      />
    </svg>
  );
}
