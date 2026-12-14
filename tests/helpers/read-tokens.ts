import { readFileSync } from "node:fs";
import { join } from "node:path";

// Reads `--color-name: #hex;` pairs from a token file so the test checks the real CSS.
export function readColorTokens(file: string) {
  const css = readFileSync(join(process.cwd(), "src/styles", file), "utf8");
  const tokens = new Map<string, string>();
  for (const match of css.matchAll(/--color-([a-z-]+):\s*(#[0-9a-f]{6});/gi)) {
    const [, name, value] = match;
    if (name && value) tokens.set(name, value.toLowerCase());
  }
  return tokens;
}
