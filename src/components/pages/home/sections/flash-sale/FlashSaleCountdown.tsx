"use client";

import { CountdownUnit } from "./CountdownUnit";
import { useCountdown } from "@/hooks/flash-sale/use-countdown";
import { splitDuration } from "@/lib/date/split-duration";
import type { FlashSaleCountdownProps } from "@/types/components/pages/home";

// Ticking boxes in a fixed-height row. Hidden from screen readers: the end date next to it is real
// text, and a value that changes every second would be noise. Nothing is animated, and with
// reduced motion the seconds box is hidden, so the row changes only once a minute.
export function FlashSaleCountdown({
  endsAt,
  locale,
  labels,
}: FlashSaleCountdownProps) {
  const left = useCountdown(endsAt);
  if (left === 0) {
    return (
      <p role="status" className="flex h-16 items-center font-bold">
        {labels.ended}
      </p>
    );
  }
  const time = left === null ? null : splitDuration(left);
  return (
    <ul aria-hidden="true" className="flex h-16 gap-2">
      {(["days", "hours", "minutes", "seconds"] as const).map((unit) => (
        <CountdownUnit
          key={unit}
          value={time ? time[unit] : null}
          label={labels[unit]}
          locale={locale}
          className={unit === "seconds" ? "motion-reduce:hidden" : undefined}
        />
      ))}
    </ul>
  );
}
