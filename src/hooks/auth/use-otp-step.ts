"use client";

import { useEffect, useState } from "react";

import type { OtpStep } from "@/types/hooks/auth";

// The code step's own state: the number the code went to (E.164, kept only in memory, never in
// the URL or storage) and the seconds until "Resend code" opens again.
export function useOtpStep(): OtpStep {
  const [phone, setPhone] = useState<string | null>(null);
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    if (seconds <= 0) return;
    const timer = setTimeout(() => setSeconds((left) => left - 1), 1000);
    return () => clearTimeout(timer);
  }, [seconds]);
  return {
    phone,
    seconds,
    start: (next, resendAfter) => {
      setPhone(next);
      setSeconds(resendAfter);
    },
    restart: setSeconds,
    clear: () => {
      setPhone(null);
      setSeconds(0);
    },
  };
}
