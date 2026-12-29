import type { AuditEntry } from "@/types/api/admin/overview";
import type { AdminMessages } from "@/types/forms/admin";
import type { Messages } from "@/types/i18n/messages";
import type { RawSearchParams } from "@/types/params/listing";

export type AdminActivityText = Messages["adminActivity"];

/** Names by the backend's word, and by kind first. */
export type FieldNames = Readonly<Record<string, string>>;
export type KindFieldNames = Readonly<Record<string, FieldNames>>;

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
  /** The changed item's `entity.type`. */
  kind: string;
  changes: AuditEntry["changes"];
  t: AdminActivityText;
};

export type ChangeValuesProps = {
  change: AuditEntry["changes"][number];
  t: AdminActivityText;
};
