// 8 → "08", for clocks (whole numbers).
export function formatTwoDigits(value: number) {
  return String(value).padStart(2, "0");
}
