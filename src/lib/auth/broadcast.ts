import { AUTH_CHANNEL_NAME, AUTH_MESSAGES } from "@/constants/auth/session";
import type { AuthMessage } from "@/types/auth/broadcast";

const isAuthMessage = (value: unknown): value is AuthMessage =>
  AUTH_MESSAGES.some((message) => message === value);

const hasChannel = () => typeof BroadcastChannel !== "undefined";

// Tells the other tabs about login, logout or a finished refresh (§12.10). This tab is not
// notified of its own messages (BroadcastChannel never echoes to the sender).
export function postAuthMessage(message: AuthMessage) {
  if (!hasChannel()) return;
  const channel = new BroadcastChannel(AUTH_CHANNEL_NAME);
  channel.postMessage(message);
  channel.close();
}

// Listens for auth messages from other tabs; returns the unsubscribe function.
export function subscribeAuthMessages(
  onMessage: (message: AuthMessage) => void,
) {
  if (!hasChannel()) return () => undefined;
  const channel = new BroadcastChannel(AUTH_CHANNEL_NAME);
  channel.onmessage = (event: MessageEvent<unknown>) => {
    if (isAuthMessage(event.data)) onMessage(event.data);
  };
  return () => channel.close();
}
