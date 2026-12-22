"use client";

import { useCountdown } from "@/hooks/flash-sale/use-countdown";
import { formatMinutes } from "@/lib/date/format-minutes";
import { fill } from "@/lib/text/fill";
import type { HoldTimerProps } from "@/types/components/pages/checkout";

// How long the items are still held, by the server's clock (D-282 Q3). At zero nothing is lost: the
// next step takes them again if they are still there. The line keeps its height while loading.
export function HoldTimer({ heldUntil, labels }: HoldTimerProps) {
  const left = useCountdown(heldUntil);
  return (
    <p className="min-h-5 text-sm text-fg-muted">
      {left === null
        ? null
        : left > 0
          ? fill(labels.holding, { time: formatMinutes(left) })
          : labels.holdEnded}
    </p>
  );
}
