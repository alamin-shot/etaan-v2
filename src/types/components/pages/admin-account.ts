import type { StaffSessions } from "@/types/api/admin/account";
import type { AdminUiText } from "@/types/components/shared/admin-editor";
import type { AdminMessages } from "@/types/forms/admin";
import type { OfficeText } from "@/types/forms/admin-office";

export type AccountText = OfficeText["account"];

type Texts = { t: AccountText; ui: AdminUiText };

export type ProfileFormProps = Texts & { name: string };

export type PasswordFormProps = Texts;

export type DevicesProps = Texts & {
  sessions: StaffSessions["items"];
  today: AdminMessages["today"];
};
