import type { ReactNode } from "react";

export type PageHeaderProps = {
  title: string;
  /** Grey line under the title. */
  description?: string;
  /** Buttons or filters at the end of the row. */
  children?: ReactNode;
};

export type PanelProps = {
  /** Unique on the page: the heading's id, which names the section. */
  id: string;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
};

export type MeterTone = "accent" | "warning" | "danger";

export type MeterBarProps = {
  /** 0–100; the number itself always stands next to the bar. */
  percent: number;
  tone?: MeterTone;
};
