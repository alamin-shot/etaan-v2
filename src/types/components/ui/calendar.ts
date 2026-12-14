import type { Locale } from "@/types/i18n/locale";

export type CalendarLabels = { previousMonth: string; nextMonth: string };

export type CalendarProps = {
  /** Selected date, "YYYY-MM-DD". */
  value?: string;
  onChange: (iso: string) => void;
  min?: string;
  max?: string;
  locale: Locale;
  labels: CalendarLabels;
  /** Defaults to today in Asia/Dhaka. */
  today?: string;
  /** Move keyboard focus into the grid when it appears (DatePicker). */
  focusOnMount?: boolean;
  className?: string;
};

export type CalendarOptions = Pick<
  CalendarProps,
  "value" | "onChange" | "min" | "max" | "focusOnMount"
> & {
  today: string;
  firstDay: number;
};

export type CalendarGridProps = {
  weeks: readonly (readonly string[])[];
  month: string;
  value?: string;
  focused: string;
  today: string;
  min?: string;
  max?: string;
  locale: Locale;
  onPick: (iso: string) => void;
  onKeyDown: (event: { key: string; preventDefault: () => void }) => void;
};

export type DatePickerProps = Omit<
  CalendarProps,
  "focusOnMount" | "className"
> & {
  label: string;
  placeholder: string;
  hint?: string;
  error?: string;
  name?: string;
  className?: string;
};
