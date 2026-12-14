import { z } from "zod";

import { isoDateTimeSchema } from "@/validations/api/common-schemas";

// GET /catalog/product-index: every published product, slug + last change only (D-219). Used for the
// real-404 check, generateStaticParams and the sitemap; never sent to the browser.
export const productIndexSchema = z.array(
  z.object({ slug: z.string(), updatedAt: isoDateTimeSchema }),
);
