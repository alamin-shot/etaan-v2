import type { ContentErrors } from "@/types/forms/admin-content";

const schemas = () => import("@/validations/admin/own-content-form-schemas");

export const loadNewPageSchema = async (t: ContentErrors) =>
  (await schemas()).createNewPageSchema(t);
export const loadNewGuideSchema = async (t: ContentErrors) =>
  (await schemas()).createNewGuideSchema(t);
