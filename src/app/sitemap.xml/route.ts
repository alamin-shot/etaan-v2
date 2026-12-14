import { sitemapIndexXml } from "@/lib/seo/sitemap/sitemap-index-xml";
import { listSitemapIds } from "@/services/seo/list-sitemap-ids";

// The index of the split sitemap files.
export async function GET() {
  return new Response(sitemapIndexXml(await listSitemapIds()), {
    headers: { "content-type": "application/xml; charset=utf-8" },
  });
}
