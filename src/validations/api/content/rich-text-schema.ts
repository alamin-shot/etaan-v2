import { z } from "zod";

import { SAFE_HREF } from "@/constants/admin/content";

// A text, or a text in parts so words can be bold or a link (BACKEND-ADMIN §10). Never HTML.
export const richTextSchema = z.union([
  z.string(),
  z.array(
    z.object({
      text: z.string(),
      bold: z.literal(true).optional(),
      href: z.string().regex(SAFE_HREF).optional(),
    }),
  ),
]);
