"use client";

import { useShallow } from "zustand/react/shallow";

import { useAuthStore } from "@/hooks/store/use-auth-store";
import { postAuthMessage } from "@/lib/auth/broadcast";
import { safeReturnTo } from "@/lib/auth/safe-return-to";
import { selectAuthActions } from "@/store/auth/auth-selectors";
import type { User } from "@/types/api/auth";

// The one place every sign-in ends (plan 14 §3): store the user, tell the other tabs, then a full
// load of the checked `returnTo` (D-234), so every page part starts from the new session. M6 adds
// the cart/wishlist merge here.
export function useAfterLogin() {
  const { setUser } = useAuthStore(useShallow(selectAuthActions));
  return (user: User) => {
    setUser(user);
    postAuthMessage("login");
    const params = new URLSearchParams(window.location.search);
    window.location.replace(safeReturnTo(params.get("returnTo")));
  };
}
