// Generates flat placeholder product photos and banners into public/mock/ (D-079, D-213).
// Run: node scripts/generate-mock-images.mjs  (Node >= 26 reads the .ts data files directly).
import { mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";

import { MOCK_COLOURS } from "../src/mocks/data/catalog/colours.ts";
import { GARMENT_SHAPES } from "../src/mocks/data/catalog/garment-shapes.ts";

import { garment, writeWebp } from "./mock-images/svg.mjs";

const OUT = fileURLToPath(new URL("../public/mock/", import.meta.url));
const write = (file, ...rest) => writeWebp(`${OUT}${file}`, ...rest);

// Product photos: 4:5, 1200×1500, front and back for every type × colour.
async function products() {
  await mkdir(`${OUT}products`, { recursive: true });
  for (const [type, shape] of Object.entries(GARMENT_SHAPES)) {
    for (const { code, swatch } of MOCK_COLOURS) {
      for (const side of ["front", "back"]) {
        const art = garment(
          shape,
          swatch,
          side,
          "translate(120 150) scale(2.4)",
        );
        await write(`products/${type}-${code}-${side}.webp`, 1200, 1500, art);
      }
    }
  }
}

// Banners: a row of garments on a coloured backdrop; desktop 1920×800, mobile 1080×1350.
const BANNERS = {
  "hero-men": {
    backdrop: "#D9DEE4",
    items: ["shirt:navy", "panjabi:white", "jeans:sky"],
  },
  "hero-women": {
    backdrop: "#EBDDD8",
    items: ["kurti:teal", "dress:maroon", "top:pink"],
  },
  "hero-juniors": {
    backdrop: "#E6E2CF",
    items: ["t-shirt:mustard", "dress:pink", "trousers:sky"],
  },
  "promo-sale": {
    backdrop: "#1C1C1C",
    items: ["polo:white", "dress:mustard", "jeans:navy"],
  },
};

async function banners() {
  await mkdir(`${OUT}banners`, { recursive: true });
  for (const [name, { backdrop, items }] of Object.entries(BANNERS)) {
    const art = (step, y, scale) =>
      items
        .map((item, index) => {
          const [type, colour] = item.split(":");
          const { swatch } = MOCK_COLOURS.find((c) => c.code === colour);
          return garment(
            GARMENT_SHAPES[type],
            swatch,
            "front",
            `translate(${step(index)} ${y}) scale(${scale})`,
          );
        })
        .join("");
    await write(
      `banners/${name}-desktop.webp`,
      1920,
      800,
      art((i) => 460 + i * 380, 120, 1.15),
      backdrop,
    );
    await write(
      `banners/${name}-mobile.webp`,
      1080,
      1350,
      art((i) => 60 + i * 330, 380, 0.9),
      backdrop,
    );
  }
}

await products();
await banners();
process.stdout.write(`Mock images written to ${OUT}\n`);
