"use client";

import { useEffect, useRef, useState } from "react";

import { NOTIFICATIONS_EVERY_MS } from "@/constants/admin/notifications";
import { useDisclosure } from "@/hooks/common/use-disclosure";
import type { Notifications } from "@/types/api/admin/notifications";

const service = () => import("@/services/admin/notifications");

// Asks once a minute, only while the tab is in front; coming back to the tab asks at once when the
// last answer is older than that.
export function useNotifications() {
  const menu = useDisclosure();
  const anchorRef = useRef<HTMLButtonElement>(null);
  const [data, setData] = useState<Notifications | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let last = 0;
    let gone = false;
    const load = async () => {
      if (document.visibilityState !== "visible") return;
      if (Date.now() - last < NOTIFICATIONS_EVERY_MS) return;
      last = Date.now();
      const result = await (await service()).getNotifications();
      if (gone) return;
      setFailed(!result.ok);
      if (result.ok) setData(result.data);
    };
    const show = () => void load();
    show();
    const timer = window.setInterval(show, NOTIFICATIONS_EVERY_MS);
    document.addEventListener("visibilitychange", show);
    return () => {
      gone = true;
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", show);
    };
  }, []);
  const newest = data?.items[0]?.at;
  return {
    menu,
    anchorRef,
    failed,
    unread: data?.unread ?? 0,
    items: data?.items ?? [],
    readAll: async () => {
      if (!newest) return;
      const result = await (await service()).readNotifications(newest);
      if (result.ok) setData(result.data);
    },
  };
}
