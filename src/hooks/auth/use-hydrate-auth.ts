"use client";

import { useEffect } from "react";
import { useShallow } from "zustand/react/shallow";

import { useAuthStore } from "@/hooks/store/use-auth-store";
import { readSessionStamp } from "@/lib/http/refresh/session-stamp";
import { getMe } from "@/services/auth/get-me";
import { selectAuthActions } from "@/store/auth/auth-selectors";

// D-227 Q1 B: pages stay static. After load, no `sx` cookie = anonymous at once (no request);
// with it, GET /api/auth/me fills the store. Returns a re-check for other tabs' "login".
export function useHydrateAuth() {
  const { setUser, setAnonymous } = useAuthStore(useShallow(selectAuthActions));
  useEffect(() => {
    const controller = new AbortController();
    void (async () => {
      if (readSessionStamp() === null) return setAnonymous();
      const result = await getMe(controller.signal);
      if (controller.signal.aborted) return;
      if (result.ok && result.data.user) setUser(result.data.user);
      else setAnonymous();
    })();
    return () => controller.abort();
  }, [setUser, setAnonymous]);
}
