"use client";

import { useState } from "react";

import { endStaffSession } from "@/lib/admin/session/end-staff-session";
import { clearStaffDrafts } from "@/store/admin/clear-staff-drafts";
import type { StaffLogoutRequest } from "@/types/api/admin/auth";

const service = () => import("@/services/admin/staff-auth");

// "Log out" (and the idle logout): our server ends the sign-in and clears the cookies, then every
// tab goes to /login (plan 16 §1). The page leaves even if the call failed.
export function useStaffLogout() {
  const [pending, setPending] = useState(false);
  const logOut = async (reason: StaffLogoutRequest["reason"] = "user") => {
    setPending(true);
    await (await service()).staffLogout({ reason });
    if (reason === "user") clearStaffDrafts();
    endStaffSession(reason === "idle" ? "idle" : undefined);
  };
  return { pending, logOut };
}
