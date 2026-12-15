"use client";

import { useEffect } from "react";
import { useShallow } from "zustand/react/shallow";

import { useAuthStore } from "@/hooks/store/use-auth-store";
import { subscribeAuthMessages } from "@/lib/auth/broadcast";
import { getMe } from "@/services/auth/get-me";
import { selectAuthActions } from "@/store/auth/auth-selectors";

// §12.10: another tab logged out → this tab is signed out too; logged in → load the user.
export function useBroadcastAuth() {
  const { setUser, setAnonymous } = useAuthStore(useShallow(selectAuthActions));
  useEffect(
    () =>
      subscribeAuthMessages((message) => {
        if (message === "logout") setAnonymous();
        if (message !== "login") return;
        void getMe().then((result) => {
          if (result.ok && result.data.user) setUser(result.data.user);
        });
      }),
    [setUser, setAnonymous],
  );
}
