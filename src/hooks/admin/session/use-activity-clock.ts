"use client";

import { useEffect, useRef } from "react";

import {
  postAdminMessage,
  subscribeAdminMessages,
} from "@/lib/admin/session/admin-broadcast";

const EVENTS = ["pointerdown", "keydown", "wheel", "touchstart"] as const;
const SHARE_EVERY_MS = 30_000;

// The time of the last staff activity in ANY admin tab (D-162): local input, or an "activity"
// message from another tab. Shared at most every 30 s, so tabs stay in step cheaply.
export function useActivityClock() {
  const last = useRef(0);
  const shared = useRef(0);
  useEffect(() => {
    last.current = Date.now();
    const mark = () => {
      const now = Date.now();
      last.current = now;
      if (now - shared.current >= SHARE_EVERY_MS) {
        shared.current = now;
        postAdminMessage("activity");
      }
    };
    EVENTS.forEach((name) =>
      window.addEventListener(name, mark, { passive: true }),
    );
    const stop = subscribeAdminMessages((message) => {
      if (message === "activity") last.current = Date.now();
    });
    return () => {
      EVENTS.forEach((name) => window.removeEventListener(name, mark));
      stop();
    };
  }, []);
  return {
    lastActivity: () => last.current,
    touch: () => {
      last.current = Date.now();
      shared.current = last.current;
      postAdminMessage("activity");
    },
  };
}
