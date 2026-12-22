import "server-only";

import { callDataSource } from "@/lib/data-source/call-data-source";
import { contentPageSchema } from "@/validations/api/content/content-page-schema";

// GET /content/pages/{slug}: structured blocks, no HTML (§14.4). `slug` must be checked before.
export const getContentPage = (slug: string) =>
  callDataSource(
    { method: "GET", path: `/content/pages/${slug}` },
    contentPageSchema,
  );
