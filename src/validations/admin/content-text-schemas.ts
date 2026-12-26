import { z } from "zod";

import { CONTENT_LIMITS as MAX } from "@/constants/admin/content";
import { blockSchema } from "@/validations/api/content/content-page-schema";
import type { ContentErrors } from "@/types/forms/admin-content";

const line = (max: number, message: string) =>
  z.string().trim().min(1, message).max(max, message);

export const createAnnouncementFormSchema = (t: ContentErrors) =>
  z.object({
    messages: z
      .array(z.object({ text: line(MAX.message, t.message) }))
      .max(MAX.messages, t.messages),
    href: z
      .string()
      .trim()
      .refine((v) => v === "" || /^\/(?!\/)\S*$/.test(v), t.href),
  });

// An information page: the text as blocks (no HTML), questions apart.
export const createPageFormSchema = (t: ContentErrors) =>
  z
    .object({
      title: line(MAX.pageTitle, t.title),
      description: z.string().trim().max(MAX.description, t.description),
      /** Only pages staff added can be hidden. */
      shown: z.boolean(),
      blocks: z.array(blockSchema),
      faq: z
        .array(
          z.object({
            anchorId: z.string(),
            question: line(MAX.question, t.question),
            answer: line(MAX.answer, t.answer),
          }),
        )
        .max(MAX.faq),
    })
    .refine((v) => v.blocks.length > 0 || v.faq.length > 0, {
      path: ["blocks"],
      message: t.text,
    });

export const createSizeGuideFormSchema = (t: ContentErrors) =>
  z.object({
    title: line(MAX.pageTitle, t.title),
    measurements: z.array(
      z.object({
        label: line(MAX.label, t.label),
        howTo: line(MAX.description, t.required),
      }),
    ),
    categories: z.array(z.object({ id: z.string(), chosen: z.boolean() })),
    sizes: z.array(
      z.object({
        label: z.string(),
        cm: z.array(
          z.object({
            value: z
              .string()
              .trim()
              .regex(/^(\d{1,3}(\.\d)?)?$/, t.cm)
              // Empty: not measured.
              .refine((v) => v === "" || Number(v) > 0, t.cm),
          }),
        ),
      }),
    ),
  });
