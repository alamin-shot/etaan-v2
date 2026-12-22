import { formatTwoDigits } from "@/lib/text/format-two-digits";

// Milliseconds → "4:32" (minutes and seconds, for the checkout hold).
export function formatMinutes(ms: number) {
  const seconds = Math.ceil(ms / 1_000);
  return `${Math.floor(seconds / 60)}:${formatTwoDigits(seconds % 60)}`;
}
