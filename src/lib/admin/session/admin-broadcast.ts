import { ADMIN_CHANNEL_NAME, ADMIN_MESSAGES } from "@/constants/admin/session";
import type { AdminMessage } from "@/types/admin/session";

const isAdminMessage = (value: unknown): value is AdminMessage =>
  ADMIN_MESSAGES.some((message) => message === value);

// One staff channel per tab (same reason as lib/auth/broadcast.ts, D-248): a tab never hears its
// own messages. Separate from the shop's "auth" channel (plan 16 §3).
let tabChannel: BroadcastChannel | null = null;

function channel() {
  if (typeof BroadcastChannel === "undefined") return null;
  tabChannel ??= new BroadcastChannel(ADMIN_CHANNEL_NAME);
  return tabChannel;
}

export function postAdminMessage(message: AdminMessage) {
  channel()?.postMessage(message);
}

export function subscribeAdminMessages(
  onMessage: (message: AdminMessage) => void,
) {
  const shared = channel();
  if (!shared) return () => undefined;
  const listener = (event: MessageEvent<unknown>) => {
    if (isAdminMessage(event.data)) onMessage(event.data);
  };
  shared.addEventListener("message", listener);
  return () => shared.removeEventListener("message", listener);
}
