import { AUTH_CHANNEL_NAME, AUTH_MESSAGES } from "@/constants/auth/session";
import type { AuthMessage } from "@/types/auth/broadcast";

const isAuthMessage = (value: unknown): value is AuthMessage =>
  AUTH_MESSAGES.some((message) => message === value);

// One channel per tab, for sending and listening alike: BroadcastChannel never delivers a message
// to the object that sent it, so a tab never hears its own login/logout (D-248). Two objects in the
// same tab would hear each other.
let tabChannel: BroadcastChannel | null = null;

function channel() {
  if (typeof BroadcastChannel === "undefined") return null;
  tabChannel ??= new BroadcastChannel(AUTH_CHANNEL_NAME);
  return tabChannel;
}

// Tells the other tabs about login, logout or a finished refresh (§12.10).
export function postAuthMessage(message: AuthMessage) {
  channel()?.postMessage(message);
}

// Listens for auth messages from other tabs; returns the unsubscribe function.
export function subscribeAuthMessages(
  onMessage: (message: AuthMessage) => void,
) {
  const shared = channel();
  if (!shared) return () => undefined;
  const listener = (event: MessageEvent<unknown>) => {
    if (isAuthMessage(event.data)) onMessage(event.data);
  };
  shared.addEventListener("message", listener);
  return () => shared.removeEventListener("message", listener);
}
