import { z } from "zod";

import { isoDateTimeSchema } from "@/validations/api/common-schemas";

// Structured blocks only, never raw HTML (§14.4). Every block has a stable anchorId (D-142).
const blockSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("heading"),
    anchorId: z.string(),
    level: z.union([z.literal(2), z.literal(3)]),
    text: z.string(),
  }),
  z.object({
    type: z.literal("paragraph"),
    anchorId: z.string(),
    text: z.string(),
  }),
  z.object({
    type: z.literal("list"),
    anchorId: z.string(),
    ordered: z.boolean(),
    items: z.array(z.string()).min(1),
  }),
]);

// GET /content/pages/{slug}
export const contentPageSchema = z.object({
  slug: z.string(),
  title: z.string(),
  description: z.string(),
  updatedAt: isoDateTimeSchema,
  blocks: z.array(blockSchema),
  faq: z
    .array(
      z.object({
        anchorId: z.string(),
        question: z.string(),
        answer: z.string(),
      }),
    )
    .optional(),
});
