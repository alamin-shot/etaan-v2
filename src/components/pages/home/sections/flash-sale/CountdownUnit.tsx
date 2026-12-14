import { cn } from "@/lib/cn";
import { formatTwoDigits } from "@/lib/text/format-two-digits";
import type { CountdownUnitProps } from "@/types/components/pages/home";

// One fixed-size box ("08 / Hours"): a changing digit can never move anything around it.
export function CountdownUnit({
  value,
  label,
  locale,
  className,
}: CountdownUnitProps) {
  return (
    <li
      className={cn(
        "flex h-16 w-16 flex-col items-center justify-center border border-fg-inverse/40",
        className,
      )}
    >
      <span className="text-xl font-bold tabular-nums">
        {value === null ? "--" : formatTwoDigits(value, locale)}
      </span>
      <span className="text-2xs">{label}</span>
    </li>
  );
}
