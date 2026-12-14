const POISHA_PER_TAKA = 100;

// Server-side rounding for every price, total and refund (D-202, D-204): always DOWN to whole Taka,
// so a customer is never charged, and a refund never pays out, more than the exact amount.
export function roundDownToTaka(poisha: number) {
  if (!Number.isSafeInteger(poisha) || poisha < 0) {
    throw new RangeError(
      `Amount must be a non-negative integer in poisha, got ${poisha}`,
    );
  }
  return Math.floor(poisha / POISHA_PER_TAKA) * POISHA_PER_TAKA;
}
