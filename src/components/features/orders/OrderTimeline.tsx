import { formatDateTime } from "@/lib/date/format-date-time";
import type { OrderTimelineProps } from "@/types/components/features/orders";

// Every step so far with its time (Dhaka); the newest is bold. In words, never colour alone.
export function OrderTimeline({ timeline, t }: OrderTimelineProps) {
  const last = timeline.length - 1;
  return (
    <ol aria-label={t.progress} className="flex flex-col gap-3 text-sm">
      {timeline.map(({ status, at }, index) => (
        <li
          key={`${status}-${at}`}
          aria-current={index === last ? "step" : undefined}
          className="flex flex-wrap items-baseline justify-between gap-x-4 border-l-2 border-border pl-3 aria-[current=step]:border-fg aria-[current=step]:font-bold"
        >
          <span>{t.status[status]}</span>
          <time dateTime={at} className="font-normal text-fg-muted">
            {formatDateTime(at)}
          </time>
        </li>
      ))}
    </ol>
  );
}
