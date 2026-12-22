"use client";

import { useShallow } from "zustand/react/shallow";

import { useAuthStore } from "@/hooks/store/use-auth-store";
import { postAuthMessage } from "@/lib/auth/broadcast";
import { logout } from "@/services/auth/logout";
import { selectAuthActions } from "@/store/auth/auth-selectors";
import { forgetAllCodesSent } from "@/store/auth/code-sent-outside";

// "Log out" (§12.8, D-247): the user's own logout clears the cookies (and drafts, once there are
// any), signs out the other tabs, then a full load of the home page (replace: Back does not return to /account).
export function useLogout() {
  const { setAnonymous } = useAuthStore(useShallow(selectAuthActions));
  return async () => {
    await logout({ reason: "user" });
    forgetAllCodesSent();
    setAnonymous();
    postAuthMessage("logout");
    window.location.replace("/");
  };
}
