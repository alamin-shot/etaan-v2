"use client";

import { useEffect, useState } from "react";

import { codeSentKey } from "@/lib/auth/code-sent-key";
import {
  codeSentWait,
  forgetCodeSent,
  rememberCodeSent,
} from "@/store/auth/code-sent-outside";
import type { OtpStep } from "@/types/hooks/auth";

// The code step's own state: where the code went (phone or email, kept only in memory, never in
// the URL or storage) and the seconds until "Resend code" opens again. `scope` = what the code is
// for. After going back or reloading, `reopen` continues with the code just sent (D-289).
export function useOtpStep(scope: string): OtpStep {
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
    sent: (next, resendAfter) => {
      rememberCodeSent(codeSentKey(scope, next), resendAfter);
      setTarget(next);
      setSeconds(resendAfter);
    },
    reopen: (next) => {
      const wait = target ? 0 : codeSentWait(codeSentKey(scope, next));
      if (wait === 0) return false;
      setTarget(next);
      setSeconds(wait);
      return true;
    },
    used: () => {
      if (target) forgetCodeSent(codeSentKey(scope, target));
    },
    clear: () => {
      setTarget(null);
      setSeconds(0);
    },
  };
}
