"use client";

import { useEffect, useState } from "react";

// True only once `flag` has stayed true for `delayMs` (no flicker for quick changes).
export function useDelayedFlag(flag: boolean, delayMs: number) {
  const [late, setLate] = useState(false);
  useEffect(() => {
    if (!flag) return;
    const timer = setTimeout(() => setLate(true), delayMs);
    return () => {
      clearTimeout(timer);
      setLate(false);
    };
  }, [flag, delayMs]);
  return flag && late;
}
