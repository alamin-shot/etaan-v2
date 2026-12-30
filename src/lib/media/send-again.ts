import { VIDEO_RETRY_MS, VIDEO_TRIES } from "@/constants/admin/video";
import type { AppError, Result } from "@/types/api/result";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// NOT_REPLAYED: the staff session was renewed on the way; the call itself was fine.
const canGoAgain = ({ isNetwork, status, code }: AppError) =>
  isNetwork || status >= 429 || code === "NOT_REPLAYED";

// Repeats a call of a video upload after a short break. Only for calls that may arrive twice
// (BACKEND-VIDEO §1). null = it was stopped before it was sent.
export async function sendAgain<T>(
  call: () => Promise<Result<T>>,
  signal: AbortSignal,
): Promise<Result<T> | null> {
  let result: Result<T> | null = null;
  for (let attempt = 1; !signal.aborted; attempt++) {
    result = await call();
    if (result.ok || !canGoAgain(result.error) || attempt === VIDEO_TRIES)
      return result;
    await wait(VIDEO_RETRY_MS * attempt);
  }
  return result;
}
