import type { Overview, OverviewQuery } from "@/types/api/admin/overview";
import type { MeterTone } from "@/types/components/shared/admin-panel";
import type { AdminIconName } from "@/types/components/shared/admin-icon";
import type { AdminOverviewText } from "@/types/components/shared/admin";
import type { AdminMessages } from "@/types/forms/admin";
import type { StaffAuthViewProps } from "@/types/components/pages/admin-login";
import type { OverviewRangeState } from "@/types/hooks/admin";

export type OverviewViewProps = StaffAuthViewProps;

export type RangePickerProps = { value: OverviewQuery; t: AdminOverviewText };

export type CustomRangeFormProps = {
  t: AdminOverviewText;
  form: OverviewRangeState["form"];
  onApply: OverviewRangeState["apply"];
};

export type OverviewSectionProps = { overview: Overview; t: AdminMessages };

export type AttentionItem = {
  label: string;
  count: number;
  href: `/admin/${string}`;
  icon: AdminIconName;
};

export type AttentionCardProps = { item: AttentionItem };

export type OverviewListItem = {
  id: string;
  name: string;
  href: `/admin/${string}`;
  detail: string;
  percent: number;
  tone: MeterTone;
};

export type OverviewListRowProps = { item: OverviewListItem; rank?: number };

export type OverviewListProps = {
  id: string;
  heading: string;
  empty: string;
  items: OverviewListItem[];
  /** Numbered rows (best first). */
  ranked?: boolean;
};
