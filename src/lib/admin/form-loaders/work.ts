import type { Messages } from "@/types/i18n/messages";

export const loadTaskFormSchema = async (
  t: Messages["adminWork"]["tasks"]["errors"],
) =>
  (await import("@/validations/admin/task-form-schema")).createTaskFormSchema(
    t,
  );

export const loadMessageFormSchema = async (
  t: Messages["adminWork"]["messages"]["errors"],
) =>
  (
    await import("@/validations/admin/message-form-schema")
  ).createMessageFormSchema(t);

export const loadJoinFormSchema = async (
  t: Messages["adminWork"]["privacy"]["errors"],
) =>
  (await import("@/validations/admin/join-form-schema")).createJoinFormSchema(
    t,
  );
