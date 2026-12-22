import "server-only";

import { DISALLOWED_PATHS } from "@/config/seo/robots-rules";
import { getSitemap } from "@/services/seo/get-sitemap";
import { listSitemapIds } from "@/services/seo/list-sitemap-ids";

// The sitemap and robots facts for the SEO page (L4, D-278), from the same code that builds
// /sitemap.xml and /robots.txt, so the numbers match what search engines read.
export async function sitemapStatus() {
  const ids = await listSitemapIds();
  const files = await Promise.all(
    ids.map(async (id) => ({ id, entries: await getSitemap(id) })),
  );
  const dates = files
    .flatMap((file) => file.entries.map((entry) => entry.lastModified))
    .filter((date) => date !== undefined)
    .map((date) => new Date(date).toISOString())
    .sort();
  return {
    files: files.map(({ id, entries }) => ({ id, count: entries.length })),
    total: files.reduce((sum, file) => sum + file.entries.length, 0),
    newest: dates.at(-1) ?? null,
    blocked: [...DISALLOWED_PATHS],
  };
}
