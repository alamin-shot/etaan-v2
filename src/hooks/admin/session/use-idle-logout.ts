"use client";

import { useEffect } from "react";

import {
  ADMIN_IDLE_MINUTES,
  ADMIN_IDLE_WARNING_SECONDS,
} from "@/constants/admin/session";
import { useActivityClock } from "@/hooks/admin/session/use-activity-clock";
import { useStaffLogout } from "@/hooks/admin/session/use-staff-logout";
import { useAdminSessionStore } from "@/hooks/store/use-admin-session-store";
import {
  selectIdleSecondsLeft,
  selectSetIdleSecondsLeft,
} from "@/store/admin/session/admin-session-selectors";

const IDLE_MS = ADMIN_IDLE_MINUTES * 60 * 1000;

// Idle logout (D-162): after 28 min without activity a warning counts down; at 30 min the staff
// member is signed out (reason "idle"). "Stay signed in" counts as activity in every tab.
export function useIdleLogout() {
  const clock = useActivityClock();
  const { logOut } = useStaffLogout();
  const secondsLeft = useAdminSessionStore(selectIdleSecondsLeft);
  const setSecondsLeft = useAdminSessionStore(selectSetIdleSecondsLeft);
  useEffect(() => {
    let done = false;
    const tick = () => {
      const left = Math.ceil(
        (IDLE_MS - (Date.now() - clock.lastActivity())) / 1000,
      );
      if (left <= 0 && !done) {
        done = true;
        void logOut("idle");
      }
      setSecondsLeft(
        left <= ADMIN_IDLE_WARNING_SECONDS ? Math.max(left, 0) : null,
      );
    };
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [clock, logOut, setSecondsLeft]);
  return {
    secondsLeft,
    stay: () => {
      clock.touch();
      setSecondsLeft(null);
    },
    logOutNow: () => void logOut("user"),
  };
}
