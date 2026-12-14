// Swatch colours come from catalogue data; only "#rrggbb" may reach the SVG fill.
export function isHexColour(value: string): value is `#${string}` {
  return /^#[0-9a-f]{6}$/i.test(value);
}
