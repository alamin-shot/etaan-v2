"use client";

import { useEffect, useRef, useState } from "react";

import { readLinkToken } from "@/lib/auth/read-link-token";
import type { VerifyEmailStatus } from "@/types/hooks/auth";

// Posts the link's token once after load. Success → login with "Email confirmed" (plan 14 §13);
// no token, a used one or an error → "invalid", which offers a new link.
export function useVerifyEmail(): VerifyEmailStatus {
  const [status, setStatus] = useState<VerifyEmailStatus>("checking");
  const sent = useRef(false);
  useEffect(() => {
    if (sent.current) return;
    sent.current = true;
    void (async () => {
      const token = readLinkToken(window.location.search);
      if (!token) return setStatus("invalid");
      const { confirmEmail } = await import("@/services/auth/account-actions");
      const result = await confirmEmail({ token });
      if (result.ok) window.location.replace("/login?reason=email-confirmed");
      else setStatus("invalid");
    })();
  }, []);
  return status;
}
