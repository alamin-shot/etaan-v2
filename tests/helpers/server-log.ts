import { readFileSync } from "node:fs";

import { ADMIN_DATA_LOG } from "./e2e-servers";

// Prerender errors the admin-data server logged (plan 19): a page added after the build must get
// its cached page without "uncached or runtime data during prerendering" (NEXT_STATIC_GEN_BAILOUT).
export const prerenderErrors = () =>
  readFileSync(ADMIN_DATA_LOG, "utf8")
    .split("\n")
    .filter((line) =>
      /NEXT_STATIC_GEN_BAILOUT|encountered uncached or runtime data/.test(line),
    );
