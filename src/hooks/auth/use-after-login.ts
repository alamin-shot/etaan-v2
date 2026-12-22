"use client";

import { useShallow } from "zustand/react/shallow";

import { useAuthStore } from "@/hooks/store/use-auth-store";
import { postAuthMessage } from "@/lib/auth/broadcast";
import { safeReturnTo } from "@/lib/auth/safe-return-to";
import { mergeCartAtLogin } from "@/lib/cart/merge-cart-at-login";
import { claimOrdersAtLogin } from "@/lib/orders/claim-orders-at-login";
import { selectAuthActions } from "@/store/auth/auth-selectors";
import type { User } from "@/types/api/auth";

// The one place every sign-in ends (plan 14 §3): join the bags (D-076) and add the guest orders to
// the account (D-232), store the user, tell the other tabs, then a full load of the checked
// `returnTo` (D-234), so every page part starts from the new session. `stayAt`: the page the
// visitor signed in on, when it was not /login.
export function useAfterLogin() {
  const { setUser } = useAuthStore(useShallow(selectAuthActions));
  return async (user: User, stayAt?: string) => {
    const params = new URLSearchParams(window.location.search);
    const next = safeReturnTo(stayAt ?? params.get("returnTo"));
    await Promise.all([mergeCartAtLogin(), claimOrdersAtLogin(next)]);
    setUser(user);
    postAuthMessage("login");
    window.location.replace(next);
  };
}
