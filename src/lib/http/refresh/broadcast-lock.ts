import { AUTH_LOCK_NAME } from "@/constants/auth/session";

// Fallback when Web Locks are missing but BroadcastChannel exists (§12.10, D-235): a tab
// announces "held" before refreshing and "released" after; other tabs wait (10 s at most).
// Before claiming, each tab waits a random 0–150 ms so a "held" from a tab that started in the
// same instant can arrive first (D-236); single-flight.ts then re-checks the session stamp.
const MAX_HOLD_MS = 10_000;
const MAX_JITTER_MS = 150;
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

const sleep = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms));

// Starts listening early, so a refresh another tab begins before ours is seen.
export function startBroadcastLock() {
  if (typeof BroadcastChannel !== "undefined") listen();
}

export async function withBroadcastLock<T>(
  run: () => Promise<T>,
  random: () => number = Math.random,
) {
  const own = listen();
  await sleep(Math.floor(random() * MAX_JITTER_MS));
  while (Date.now() < busyUntil) await waitForRelease(busyUntil - Date.now());
  own.postMessage("held");
  try {
    return await run();
  } finally {
    own.postMessage("released");
  }
}
