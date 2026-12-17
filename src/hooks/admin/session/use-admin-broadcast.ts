"use client";

import { useEffect } from "react";

import { endStaffSession } from "@/lib/admin/session/end-staff-session";
import { subscribeAdminMessages } from "@/lib/admin/session/admin-broadcast";

// Another tab logged out (or its session ended): this tab leaves the console too (plan 16 §1).
export function useAdminBroadcast() {
  useEffect(
    () =>
      subscribeAdminMessages((message) => {
        if (message === "logout") endStaffSession(undefined, true);
      }),
    [],
  );
}
