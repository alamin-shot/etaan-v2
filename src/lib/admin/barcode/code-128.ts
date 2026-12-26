import {
  CODE_128_START_B,
  CODE_128_STOP,
  CODE_128_WIDTHS,
} from "@/constants/admin/code-128";
import type { BarcodeShape } from "@/types/admin/barcode";

const PRINTABLE = /^[ -~]{1,40}$/;

// The bars of a text as Code 128 set B: start, characters, check digit, end. null: a text a scanner
// could not read back (empty, too long, or not plain ASCII).
export function code128(text: string): BarcodeShape | null {
  if (!PRINTABLE.test(text)) return null;
  const values = [...text].map((char) => char.charCodeAt(0) - 32);
  const sum = values.reduce(
    (total, value, index) => total + value * (index + 1),
    CODE_128_START_B,
  );
  const codes = [CODE_128_START_B, ...values, sum % 103, CODE_128_STOP];
  const bars: { x: number; width: number }[] = [];
  let x = 0;
  for (const code of codes)
    for (const [index, digit] of [...(CODE_128_WIDTHS[code] ?? "")].entries()) {
      const width = Number(digit);
      if (index % 2 === 0) bars.push({ x, width });
      x += width;
    }
  return { bars, width: x };
}
