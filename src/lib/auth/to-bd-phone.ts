// Local input → E.164 (+8801[3-9]XXXXXXXX), or null. Accepts 01712345678, 1712345678,
// 8801712345678 and +8801712345678, with spaces or dashes (D-091: Bangladesh numbers only).
const LOCAL = /^0?(1[3-9]\d{8})$/;

export function toBdPhone(input: string): string | null {
  const digits = input.replace(/[\s-]/g, "").replace(/^\+?880/, "");
  const match = LOCAL.exec(digits);
  return match ? `+880${match[1]}` : null;
}

// +8801712345678 → 01712345678, for showing the number back to the visitor.
export function toLocalPhone(e164: string): string {
  return e164.replace(/^\+880/, "0");
}
