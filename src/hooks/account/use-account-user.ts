"use client";

import { useRouter } from "next/navigation";
import { useShallow } from "zustand/react/shallow";

import { useAuthStore } from "@/hooks/store/use-auth-store";
import { selectAuthActions } from "@/store/auth/auth-selectors";
import type { User } from "@/types/api/auth";

// After a change on /account: the header's user in the store, then the server part of the page
// renders again with the new data (the page reads the user on the server).
export function useAccountUser() {
  const { setUser } = useAuthStore(useShallow(selectAuthActions));
  const router = useRouter();
  return (user: User) => {
    setUser(user);
    router.refresh();
  };
}
