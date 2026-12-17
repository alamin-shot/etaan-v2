"use client";

import { usePathname, useSearchParams } from "next/navigation";

import { AUTH_PAGE_PATHS } from "@/constants/auth/session";
import { useAuthStore } from "@/hooks/store/use-auth-store";
import { loginUrl } from "@/lib/auth/login-url";
import { selectIsAuthenticated } from "@/store/auth/auth-selectors";

// Header account icon (D-236): signed in → /account; otherwise login with this page as returnTo.
// On the auth pages themselves it stays plain /login.
export function useAccountLink() {
  const signedIn = useAuthStore(selectIsAuthenticated);
  const pathname = usePathname();
  const search = useSearchParams().toString();
  if (signedIn) return "/account" as const;
  if (AUTH_PAGE_PATHS.some((path) => path === pathname))
    return "/login" as const;
  return loginUrl(pathname, search ? `?${search}` : "");
}
