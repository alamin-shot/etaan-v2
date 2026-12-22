import "server-only";

import type { SeoFileType } from "@/types/seo/seo-file";

// One SEO file as an answer; crawlers always ask whether it changed.
export const seoFile = (text: string, type: SeoFileType) =>
  new Response(text, {
    headers: {
      "content-type": `${type}; charset=utf-8`,
      "cache-control": "public, max-age=0, must-revalidate",
    },
  });
