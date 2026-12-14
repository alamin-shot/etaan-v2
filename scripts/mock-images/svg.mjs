// SVG building blocks for the generated placeholder images (D-213).
import sharp from "sharp";

const BACKDROP = "#ECEAE5";
const QUALITY = 82;

// Darker edge for the outline so white garments still read on the light backdrop.
function shade(hex, amount) {
  const value = Number.parseInt(hex.slice(1), 16);
  const channel = (shift) =>
    Math.max(0, Math.round(((value >> shift) & 255) * amount));
  return `rgb(${channel(16)},${channel(8)},${channel(0)})`;
}

export function garment(shape, swatch, side, transform = "") {
  const edge = shade(swatch, 0.72);
  return `<g transform="${transform}" stroke-linejoin="round" stroke-linecap="round">
    <path d="${shape.body}" fill="${swatch}" stroke="${edge}" stroke-width="4"/>
    <path d="${shape[side]}" fill="none" stroke="${edge}" stroke-width="5"/>
  </g>`;
}

export async function writeWebp(
  path,
  width,
  height,
  content,
  backdrop = BACKDROP,
) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
    <rect width="100%" height="100%" fill="${backdrop}"/>${content}</svg>`;
  await sharp(Buffer.from(svg)).webp({ quality: QUALITY }).toFile(path);
}
