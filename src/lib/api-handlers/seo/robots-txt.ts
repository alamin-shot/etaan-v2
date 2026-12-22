import "server-only";

import { publicEnv } from "@/config/env-public";
import { seoFile } from "@/lib/api-handlers/seo/seo-file";
import { buildRobotsTxt } from "@/lib/seo/build-robots-txt";

// /robots.txt (D-044, D-142).
export const robotsTxt = () =>
  seoFile(buildRobotsTxt(publicEnv.NEXT_PUBLIC_SITE_URL), "text/plain");
