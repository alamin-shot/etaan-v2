import { z } from "zod";

import { CONTENT_LIMITS as MAX } from "@/constants/admin/content";
import type { ContentErrors } from "@/types/forms/admin-content";

export const createNewPageSchema = (t: ContentErrors) =>
  z.object({
    title: z.string().trim().min(1, t.title).max(MAX.pageTitle, t.title),
  });

export const createNewGuideSchema = (t: ContentErrors) =>
  z.object({
    title: z.string().trim().min(1, t.title).max(MAX.pageTitle, t.title),
    copyOf: z.string().min(1, t.copyOf),
    sizeSet: z.string(),
  });
