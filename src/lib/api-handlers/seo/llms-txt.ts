import "server-only";

import { publicEnv } from "@/config/env-public";
import { siteConfig } from "@/config/site/site";
import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { seoFile } from "@/lib/api-handlers/seo/seo-file";
import { buildLlmsTxt } from "@/lib/seo/build-llms-txt";
import enSeo from "@/messages/en/seo.json";
import { storeMemory } from "@/services/content/store-memory";
import { listLlmsLinks } from "@/services/seo/list-llms-links";

// /llms.txt (D-045): a plain map of the shop for AI tools, from public data only.
export async function llmsTxt() {
  const site = publicEnv.NEXT_PUBLIC_SITE_URL;
  const [links, store] = await Promise.all([
    listLlmsLinks(),
    isModuleOn("brand") ? storeMemory.current() : null,
  ]);
  const name = store?.name || siteConfig.name;
  return seoFile(
    buildLlmsTxt({ name, url: site }, enSeo.siteDescription, links),
    "text/plain",
  );
}
