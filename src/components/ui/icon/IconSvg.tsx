import { cn } from "@/lib/cn";
import type { IconSvgProps } from "@/types/components/ui/icon";

// Draws one icon shape with the shared style: 24×24 grid, 1.5 stroke, square caps (D-196).
export function IconSvg({ shape, size = 20, label, className }: IconSvgProps) {
  const a11y = label
    ? { role: "img", "aria-label": label }
    : { "aria-hidden": true };

  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="square"
      strokeLinejoin="miter"
      focusable="false"
      className={cn("shrink-0", className)}
      {...a11y}
    >
      {shape.paths.map((d) => (
        <path key={d} d={d} />
      ))}
      {shape.circles?.map(([cx, cy, r]) => (
        <circle key={`${cx}-${cy}-${r}`} cx={cx} cy={cy} r={r} />
      ))}
    </svg>
  );
}
