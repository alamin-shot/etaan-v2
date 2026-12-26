import type { ContentErrors } from "@/types/forms/admin-content";

const texts = () => import("@/validations/admin/content-text-schemas");

export const loadHomeFormSchema = async (t: ContentErrors) =>
  (
    await import("@/validations/admin/content-form-schemas")
  ).createHomeFormSchema(t);

export const loadAnnouncementFormSchema = async (t: ContentErrors) =>
  (await texts()).createAnnouncementFormSchema(t);

export const loadPageFormSchema = async (t: ContentErrors) =>
  (await texts()).createPageFormSchema(t);

export const loadSizeGuideFormSchema = async (t: ContentErrors) =>
  (await texts()).createSizeGuideFormSchema(t);
