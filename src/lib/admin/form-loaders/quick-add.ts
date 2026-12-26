import type { QuickAddKind, QuickAddText } from "@/types/admin/quick-add";

const loader = (kind: QuickAddKind) => async (t: QuickAddText["errors"]) =>
  (
    await import("@/validations/admin/quick-add-form-schema")
  ).createQuickAddSchema(kind, t);

/** One stable loader per kind. */
export const QUICK_ADD_LOADERS = {
  supplier: loader("supplier"),
  courier: loader("courier"),
  category: loader("category"),
  colour: loader("colour"),
  collection: loader("collection"),
} as const;
