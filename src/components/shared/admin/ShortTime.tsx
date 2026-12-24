import type { ShortTimeProps } from "@/types/components/shared/admin";

// A short date; the full date and time show on hover and are what screen readers hear.
export function ShortTime({ time }: ShortTimeProps) {
  return (
    <time dateTime={time.iso} title={time.full} className="whitespace-nowrap">
      <span aria-hidden="true">{time.short}</span>
      <span className="sr-only">{time.full}</span>
    </time>
  );
}
