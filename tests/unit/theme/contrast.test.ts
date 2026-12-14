import { describe, expect, it } from "vitest";

import { contrastRatio } from "../../helpers/contrast";
import { readColorTokens } from "../../helpers/read-tokens";

const light = readColorTokens("tokens.css");
const dark = new Map([...light, ...readColorTokens("tokens-dark.css")]);

// [foreground, background, minimum]: 4.5 for text, 3 for UI parts and the focus ring.
const PAIRS: [string, string, number][] = [
  ["fg", "bg", 4.5],
  ["fg", "bg-subtle", 4.5],
  ["fg-muted", "bg", 4.5],
  ["fg-muted", "bg-subtle", 4.5],
  ["fg-inverse", "bg-inverse", 4.5],
  ["sale", "bg", 4.5],
  ["sale", "bg-subtle", 4.5],
  ["danger", "bg", 4.5],
  ["success", "bg", 4.5],
  ["warning", "bg", 4.5],
  ["border-strong", "bg", 3],
  ["focus", "bg", 3],
  ["focus", "bg-subtle", 3],
];

describe.each([
  ["light", light],
  ["dark", dark],
])("%s theme contrast", (_name, tokens) => {
  it.each(PAIRS)("%s on %s ≥ %s : 1", (fg, bg, min) => {
    const a = tokens.get(fg);
    const b = tokens.get(bg);
    expect(a, `missing --color-${fg}`).toBeDefined();
    expect(b, `missing --color-${bg}`).toBeDefined();
    expect(contrastRatio(a ?? "", b ?? "")).toBeGreaterThanOrEqual(min);
  });
});
