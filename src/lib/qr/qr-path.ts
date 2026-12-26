import { encode } from "uqr";

// A QR code as one SVG path: a 1 × 1 square for every dark cell, with the 4 empty cells around it
// that phones need.
export function qrPath(text: string) {
  const { data, size } = encode(text, { ecc: "M", border: 4 });
  const path = data
    .flatMap((row, y) =>
      row.flatMap((dark, x) => (dark ? [`M${x} ${y}h1v1h-1z`] : [])),
    )
    .join("");
  return { path, size };
}
