import { z } from "zod";

import { QUICK_ADD_LIMITS as MAX } from "@/constants/admin/quick-add";
import type { QuickAddKind, QuickAddText } from "@/types/admin/quick-add";

// One short form for every kind; only its own fields are needed.
export const createQuickAddSchema = (
  kind: QuickAddKind,
  t: QuickAddText["errors"],
) => {
  const isFor = (one: QuickAddKind) => kind === one;
  return z.object({
    name: z.string().trim().min(1, t.name).max(MAX.name, t.name),
    phone: z.string().trim().max(MAX.phone, t.phone),
    swatch: z
      .string()
      .refine((v) => !isFor("colour") || /^#[0-9a-fA-F]{6}$/.test(v), t.swatch),
    parentId: z.string().refine((v) => !isFor("category") || v !== "", t.group),
    sizeSet: z
      .string()
      .refine((v) => !isFor("category") || v !== "", t.sizeSet),
  });
};
