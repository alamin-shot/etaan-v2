import { waitUnlessAborted } from "@/lib/http/retry-policy";

const MAX_WAIT_MS = 4_000;

// Waits for extra work that must never hold up or fail what the customer is doing: 4 s at most, and
// a failure counts as done.
export async function settleSoon(work: Promise<unknown>) {
  await Promise.race([work.catch(() => null), waitUnlessAborted(MAX_WAIT_MS)]);
}
