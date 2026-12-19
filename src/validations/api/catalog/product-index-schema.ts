import { z } from "zod";

import { isoDateTimeSchema } from "@/validations/api/common-schemas";

// GET /catalog/product-index: every published product, slug + last change only (D-219). Used for the
// real-404 check, generateStaticParams and the sitemap; never sent to the browser. `formerSlugs`:
// addresses it had before a slug change, answered with a 308 to the current one (D-232, D-262).
export const productIndexSchema = z.array(
  z.object({
    slug: z.string(),
    updatedAt: isoDateTimeSchema,
    formerSlugs: z.array(z.string()).optional(),
  }),
);
