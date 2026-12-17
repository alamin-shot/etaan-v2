"use client";

import { useEffect, useRef } from "react";

import { useAuthStore } from "@/hooks/store/use-auth-store";
import { safeReturnTo } from "@/lib/auth/safe-return-to";
import { selectAuthStatus } from "@/store/auth/auth-selectors";
import type { AuthStatus } from "@/types/store/auth";

// /login (D-248 #3, D-249): when the first session check after load finds a live session (the
// silent renewal worked), go on at once to the checked returnTo, or /account without one. A
// sign-in made on this page is left to useAfterLogin. Returns whether the form may show: only
// once this tab is known to be signed out.
export function useLoginContinue() {
  const status = useAuthStore(selectAuthStatus);
  const first = useRef<AuthStatus | null>(null);
  useEffect(() => {
    if (status === "unknown") return;
    first.current ??= status;
    if (first.current !== "authenticated") return;
    const returnTo = new URLSearchParams(window.location.search).get(
      "returnTo",
    );
    window.location.replace(
      returnTo === null ? "/account" : safeReturnTo(returnTo),
    );
  }, [status]);
  return status === "anonymous";
}
