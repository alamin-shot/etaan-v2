import { readdirSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import {
  ROOT_PATHS,
  STOREFRONT_ROUTE_PATTERNS,
} from "@/config/routes/route-patterns";
import { CONTENT_PAGE_SLUGS } from "@/constants/content/content-pages";

// Content pages live at /<slug> through the [page] route, next to every other top-level route.
// A slug must never share a name with another route, a root file or an old language prefix (D-238).
const contentSlugs: readonly string[] = CONTENT_PAGE_SLUGS;

const staticFolders = (dir: string) =>
  readdirSync(join(process.cwd(), dir), { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .filter((name) => !/^[[(]/.test(name));

const reserved = new Set<string>([
  ...STOREFRONT_ROUTE_PATTERNS.map(
    (pattern) => pattern.split("/")[0] ?? "",
  ).filter((first) => first && !contentSlugs.includes(first)),
  ...ROOT_PATHS,
  ...staticFolders("src/app"),
  ...staticFolders("src/app/(shop)"),
  "en",
  "bn",
]);

describe("reserved top-level route names", () => {
  it("knows the main routes", () => {
    for (const name of ["c", "p", "search", "size-guide", "login", "admin"]) {
      expect(reserved.has(name)).toBe(true);
    }
  });

  it.each(CONTENT_PAGE_SLUGS)(
    "content page %s clashes with no route",
    (slug) => {
      expect(reserved.has(slug)).toBe(false);
    },
  );

  it("every content page is a known route", () => {
    for (const slug of CONTENT_PAGE_SLUGS) {
      expect(STOREFRONT_ROUTE_PATTERNS).toContain(slug);
    }
  });
});
