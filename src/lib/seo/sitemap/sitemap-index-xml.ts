import { absoluteUrl } from "@/lib/seo/json-ld/absolute-url";

// /sitemap.xml: the list of sitemap files (Next.js makes the files, not this index).
export function sitemapIndexXml(ids: readonly string[]) {
  const files = ids.map(
    (id) =>
      `<sitemap><loc>${absoluteUrl(`/sitemaps/sitemap/${id}.xml`)}</loc></sitemap>`,
  );
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...files,
    "</sitemapindex>",
    "",
  ].join("\n");
}
