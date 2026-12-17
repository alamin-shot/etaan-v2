"use client";

import { useEffect, useState } from "react";

import type { OtpStep } from "@/types/hooks/auth";

// The code step's own state: where the code went (phone or email, kept only in memory, never in
// the URL or storage) and the seconds until "Resend code" opens again.
export function useOtpStep(): OtpStep {
  const [target, setTarget] = useState<OtpStep["target"]>(null);
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    if (seconds <= 0) return;
    const timer = setTimeout(() => setSeconds((left) => left - 1), 1000);
    return () => clearTimeout(timer);
  }, [seconds]);
  return {
    target,
    seconds,
    start: (next, resendAfter) => {
      setTarget(next);
      setSeconds(resendAfter);
    },
    restart: setSeconds,
    clear: () => {
      setTarget(null);
      setSeconds(0);
    },
  };
}
