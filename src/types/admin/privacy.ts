import type { z } from "zod";

import type { AdminUiText } from "@/types/components/shared/admin-editor";
import type { AdminMessages } from "@/types/forms/admin";
import type { Messages } from "@/types/i18n/messages";
import type { createJoinFormSchema } from "@/validations/admin/join-form-schema";
import type {
  joinPreviewSchema,
  joinSchema,
} from "@/validations/api/admin/privacy-schemas";

export type JoinPreview = z.output<typeof joinPreviewSchema>;
export type JoinWrite = z.output<typeof joinSchema>;
export type PrivacyText = Messages["adminWork"]["privacy"];
export type JoinFormValues = z.infer<ReturnType<typeof createJoinFormSchema>>;

export type PrivacyProps = {
  customer: { id: string; name: string; version: number };
  t: PrivacyText;
  ui: AdminUiText;
};

export type PrivacyPanelProps = Pick<PrivacyProps, "customer"> & {
  permissions: readonly string[];
  admin: AdminMessages;
};
