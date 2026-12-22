import { setTimeout as wait } from "node:timers/promises";

const BUSY = new Set(["EPERM", "EACCES", "EBUSY"]);
const TRIES = 20;

const codeOf = (error: unknown) =>
  error instanceof Error && "code" in error ? String(error.code) : "";

// Windows refuses to replace a file while somebody reads it, and to read one while it is replaced.
// That lasts a few milliseconds, so the step is tried again (up to about 2 s in all).
export async function retryBusy<T>(run: () => Promise<T>): Promise<T> {
  for (let attempt = 1; ; attempt += 1) {
    try {
      return await run();
    } catch (error) {
      if (attempt === TRIES || !BUSY.has(codeOf(error))) throw error;
      await wait(attempt * 10);
    }
  }
}
