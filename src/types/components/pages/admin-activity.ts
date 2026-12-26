import type { AuditEntry } from "@/types/api/admin/overview";
import type { AdminMessages } from "@/types/forms/admin";
import type { Messages } from "@/types/i18n/messages";
import type { RawSearchParams } from "@/types/params/listing";

export type AdminActivityText = Messages["adminActivity"];

export type ActivityViewProps = { searchParams: Promise<RawSearchParams> };

export type ActivityEntryProps = {
  entry: AuditEntry;
  t: AdminMessages;
  tActivity: AdminActivityText;
};

export type ActivityListProps = Omit<ActivityEntryProps, "entry"> & {
  entries: readonly AuditEntry[];
};

export type ChangeListProps = {
  changes: AuditEntry["changes"];
  t: AdminActivityText;
};
