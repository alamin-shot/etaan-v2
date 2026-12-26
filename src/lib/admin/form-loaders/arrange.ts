import type { ArrangeText } from "@/types/admin/arrange";

export const loadArrangeSchema = async (t: ArrangeText["errors"]) =>
  (await import("@/validations/admin/arrange-form-schema")).createArrangeSchema(
    t,
  );
