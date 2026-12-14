import { publicEnv } from "@/config/env-public";
import enSeo from "@/messages/en/seo.json";
import { buildLlmsTxt } from "@/lib/seo/build-llms-txt";
import { listLlmsLinks } from "@/services/seo/list-llms-links";

// Plain text at /llms.txt (D-045): only cached public data is read, so the file is prerendered.
export async function GET() {
  return new Response(
    buildLlmsTxt(
      publicEnv.NEXT_PUBLIC_SITE_URL,
      enSeo.siteDescription,
      await listLlmsLinks(),
    ),
    { headers: { "content-type": "text/plain; charset=utf-8" } },
  );
}
