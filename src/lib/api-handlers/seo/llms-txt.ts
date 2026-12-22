import "server-only";

import { publicEnv } from "@/config/env-public";
import { seoFile } from "@/lib/api-handlers/seo/seo-file";
import { buildLlmsTxt } from "@/lib/seo/build-llms-txt";
import enSeo from "@/messages/en/seo.json";
import { listLlmsLinks } from "@/services/seo/list-llms-links";

// /llms.txt (D-045): a plain map of the shop for AI tools, from public data only.
export async function llmsTxt() {
  const site = publicEnv.NEXT_PUBLIC_SITE_URL;
  const links = await listLlmsLinks();
  return seoFile(
    buildLlmsTxt(site, enSeo.siteDescription, links),
    "text/plain",
  );
}
