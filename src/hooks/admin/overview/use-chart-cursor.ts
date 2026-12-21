"use client";

import { useState } from "react";
import type { ChangeEvent, PointerEvent } from "react";

// The day being read on the revenue chart: purely visual state (§10.5). Mouse: the column under
// it. Touch keeps the last tapped day. Keyboard: a range input moves day by day.
export function useChartCursor(count: number) {
  const [active, setActive] = useState<number | null>(null);
  const last = count - 1;
  return {
    active,
    value: Math.min(active ?? last, last),
    show: setActive,
    onLeave: (event: PointerEvent) => {
      if (event.pointerType === "mouse") setActive(null);
    },
    onFocus: () => setActive((index) => index ?? last),
    onBlur: () => setActive(null),
    onChange: (event: ChangeEvent<HTMLInputElement>) =>
      setActive(Number(event.target.value)),
  };
}
