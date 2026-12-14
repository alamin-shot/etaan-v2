import { getSitemap } from "@/services/seo/get-sitemap";
import { listSitemapIds } from "@/services/seo/list-sitemap-ids";
import type { SitemapProps } from "@/types/routes/sitemap";

// /sitemaps/sitemap/<id>.xml, split by type (Part 5 §1); /sitemap.xml lists these files. In its own
// folder because Next.js reserves /sitemap.xml for a sitemap.ts at the root.
export async function generateSitemaps() {
  return (await listSitemapIds()).map((id) => ({ id }));
}

export default async function sitemap({ id }: SitemapProps) {
  return getSitemap(await id);
}
