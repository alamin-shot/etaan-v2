import { describe, expect, it } from "vitest";

import { contrastRatio } from "../../helpers/contrast";
import { readColorTokens } from "../../helpers/read-tokens";

const light = new Map([
  ...readColorTokens("tokens.css"),
  ...readColorTokens("tokens-roles.css"),
]);
const dark = new Map([...light, ...readColorTokens("tokens-dark.css")]);
const adminLight = new Map([...light, ...readColorTokens("tokens-admin.css")]);
const adminDark = new Map([
  ...adminLight,
  ...readColorTokens("tokens-admin-dark.css"),
]);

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
  ["fg", "canvas", 4.5],
  ["fg-muted", "canvas", 4.5],
  ["fg-muted", "sidebar", 4.5],
  ["danger", "canvas", 4.5],
  ["accent", "bg", 4.5],
  ["accent", "canvas", 4.5],
  ["accent", "sidebar", 4.5],
  ["on-primary", "primary", 4.5],
  ["border-strong", "bg", 3],
  ["border-strong", "canvas", 3],
  ["focus", "bg", 3],
  ["focus", "bg-subtle", 3],
];

describe.each([
  ["light", light],
  ["dark", dark],
  ["admin light", adminLight],
  ["admin dark", adminDark],
])("%s theme contrast", (_name, tokens) => {
  it.each(PAIRS)("%s on %s ≥ %s : 1", (fg, bg, min) => {
    const a = tokens.get(fg);
    const b = tokens.get(bg);
    expect(a, `missing --color-${fg}`).toBeDefined();
    expect(b, `missing --color-${bg}`).toBeDefined();
    expect(contrastRatio(a ?? "", b ?? "")).toBeGreaterThanOrEqual(min);
  });
});
