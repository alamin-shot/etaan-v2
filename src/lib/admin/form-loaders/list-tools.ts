import type { ShortNameErrors } from "@/types/forms/admin-list-tools";

export const loadListSettingsSchema = async () =>
  (await import("@/validations/admin/list-settings-schema")).listSettingsSchema;

export const loadMenuChoiceSchema = async () =>
  (await import("@/validations/admin/menu-choice-schema")).menuChoiceSchema;

export const loadShortNameSchema = async (t: ShortNameErrors) =>
  (await import("@/validations/admin/short-name-schema")).createShortNameSchema(
    t,
  );
