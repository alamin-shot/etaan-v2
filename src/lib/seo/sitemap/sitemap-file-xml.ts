import type { MetadataRoute } from "next";

// One sitemap file as XML. The addresses come from checked slugs, so nothing needs escaping.
export function sitemapFileXml(entries: MetadataRoute.Sitemap) {
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries.flatMap(({ url, lastModified }) => [
      "<url>",
      `<loc>${url}</loc>`,
      ...(lastModified ? [`<lastmod>${String(lastModified)}</lastmod>`] : []),
      "</url>",
    ]),
    "</urlset>",
    "",
  ].join("\n");
}
