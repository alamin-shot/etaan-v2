import { AUTH_LOCK_NAME } from "@/constants/auth/session";

// Fallback when Web Locks are missing but BroadcastChannel exists (§12.10): a tab announces
// "held" before refreshing and "released" after; other tabs wait for "released" (10 s at most).
// Two tabs starting in the same instant can still both refresh; Web Locks have no such gap.
const MAX_HOLD_MS = 10_000;
let channel: BroadcastChannel | null = null;
let busyUntil = 0;
const waiters: Array<() => void> = [];

function listen() {
  if (channel) return channel;
  channel = new BroadcastChannel(AUTH_LOCK_NAME);
  channel.onmessage = (event: MessageEvent<unknown>) => {
    if (event.data === "held") busyUntil = Date.now() + MAX_HOLD_MS;
    if (event.data === "released") {
      busyUntil = 0;
      waiters.splice(0).forEach((wake) => wake());
    }
  };
  return channel;
}

const waitForRelease = (ms: number) =>
  new Promise<void>((resolve) => {
    const timer = setTimeout(wake, ms);
    function wake() {
      clearTimeout(timer);
      resolve();
    }
    waiters.push(wake);
  });

// Starts listening early, so a refresh another tab begins before ours is seen.
export function startBroadcastLock() {
  if (typeof BroadcastChannel !== "undefined") listen();
}

export async function withBroadcastLock<T>(run: () => Promise<T>) {
  const own = listen();
  while (Date.now() < busyUntil) await waitForRelease(busyUntil - Date.now());
  own.postMessage("held");
  try {
    return await run();
  } finally {
    own.postMessage("released");
  }
}
