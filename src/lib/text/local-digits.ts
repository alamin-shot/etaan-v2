import type { Locale } from "@/types/i18n/locale";

const BENGALI_ZERO = 0x09e6;

// Digits in the locale's script: "12" → "১২" for bn. A tiny stand-in for Intl.NumberFormat where no
// grouping is needed: the first Intl formatter alone blocks a phone for about 50 ms (D-222).
export function localDigits(digits: string, locale: Locale) {
  if (locale !== "bn") return digits;
  return digits.replace(/[0-9]/g, (digit) =>
    String.fromCharCode(BENGALI_ZERO + Number(digit)),
  );
}
