import { describe, expect, it } from "vitest";

import { MESSAGE_LOADERS } from "@/lib/i18n/message-loaders";
import type { Namespace } from "@/types/i18n/messages";

// Every Bangla dictionary must have exactly the English keys (D-208), and no empty text.
function keyPaths(value: unknown, prefix = ""): string[] {
  if (typeof value !== "object" || value === null) return [prefix];
  return Object.entries(value)
    .flatMap(([key, child]) =>
      keyPaths(child, prefix ? `${prefix}.${key}` : key),
    )
    .sort();
}

function emptyValues(value: unknown): string[] {
  if (typeof value === "string") return value.trim() ? [] : [value];
  if (typeof value !== "object" || value === null) return [];
  return Object.values(value).flatMap(emptyValues);
}

describe("dictionaries", () => {
  const namespaces: Namespace[] = [
    "auth",
    "catalog",
    "common",
    "content",
    "errors",
    "footer",
    "header",
    "menu",
    "product",
    "search",
    "seo",
  ];

  it("the list above covers every loader", () => {
    expect(Object.keys(MESSAGE_LOADERS.en).sort()).toEqual(namespaces);
  });

  it("bn has the same namespaces as en", () => {
    expect(Object.keys(MESSAGE_LOADERS.bn).sort()).toEqual(
      [...namespaces].sort(),
    );
  });

  it.each(namespaces)(
    "%s: same keys in en and bn, none empty",
    async (namespace) => {
      const en = (await MESSAGE_LOADERS.en[namespace]()).default;
      const bn = (await MESSAGE_LOADERS.bn[namespace]()).default;
      expect(keyPaths(bn)).toEqual(keyPaths(en));
      expect(emptyValues(en)).toEqual([]);
      expect(emptyValues(bn)).toEqual([]);
    },
  );
});
