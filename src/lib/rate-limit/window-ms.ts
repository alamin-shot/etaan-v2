import type { RateLimitRule } from "@/types/security/rate-limit";

const UNIT_MS = new Map([
  ["ms", 1],
  ["s", 1_000],
  ["m", 60_000],
  ["h", 3_600_000],
  ["d", 86_400_000],
]);

// "10 m" → 600000. An unknown unit is a mistake in our own rules: say so instead of not limiting.
export function windowMs(window: RateLimitRule["window"]) {
  const [, amount, unit = ""] = /^(\d+) ?(\w+)$/.exec(window) ?? [];
  const ms = Number(amount) * (UNIT_MS.get(unit) ?? NaN);
  if (!(ms > 0)) throw new Error(`Unknown rate-limit window: ${window}`);
  return ms;
}
