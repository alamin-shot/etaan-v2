import "server-only";

import { after } from "next/server";

import {
  MEMORY_MAX_WAIT_MS,
  MEMORY_RECHECK_GAP_MS,
} from "@/constants/cache/lifetimes";
import type { Result } from "@/types/api/result";
import type { Memory, MemoryLimits } from "@/types/cache/memory";

const pause = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms));

const within = (work: Promise<void>) =>
  Promise.race([work, pause(MEMORY_MAX_WAIT_MS)]);

// Keeps PUBLIC data in this server's memory, for proxy.ts, where Next.js's cache is not available
// (D-299). One load at a time, however many visitors ask. If a load fails, the last good value stays
// in use and the next try waits `freshMs`, so a backend outage never slows every page down.
export function remember<T>(
  load: () => Promise<Result<T>>,
  { freshMs, usableMs }: MemoryLimits,
): Memory<T> {
  let value: T | null = null;
  let loadedAt = -Infinity;
  let triedAt = -Infinity;
  let running: Promise<void> | null = null;
  let renewal: Promise<void> | null = null;

  const refresh = () => {
    if (running) return running;
    triedAt = Date.now();
    running = load()
      .then((result) => {
        if (!result.ok) return;
        value = result.data;
        loadedAt = Date.now();
      })
      .finally(() => {
        running = null;
      });
    return running;
  };

  // A load that began a moment ago may have missed what was just created: wait for the next one.
  // Everyone who asks meanwhile shares it.
  const renew = async () => {
    const wait = triedAt + MEMORY_RECHECK_GAP_MS - Date.now();
    if (wait > 0) await pause(wait);
    await refresh().finally(() => {
      renewal = null;
    });
  };

  return {
    async current() {
      if (!running && Date.now() - triedAt < freshMs) return value;
      const work = refresh();
      if (Date.now() - loadedAt < usableMs) after(() => work);
      else await within(work);
      return value;
    },
    async recheck() {
      await within((renewal ??= renew()));
      return value;
    },
  };
}
