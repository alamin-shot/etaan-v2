import type { Overview, OverviewQuery } from "@/types/api/admin/overview";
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

export type OverviewListProps = {
  heading: string;
  empty: string;
  items: { id: string; name: string; detail: string }[];
};
