import type { Route } from "next";
import type { ReactNode } from "react";

import type { ToolsText } from "@/types/admin/items";
import type { AdminUiText } from "@/types/components/shared/admin-editor";

import type { AdminMessages } from "@/types/forms/admin";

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
  /** At the end of the title strip. */
  action?: ReactNode;
  children: ReactNode;
  className?: string;
};

/** Where a note belongs. */
export type NoteOwner = { kind: "orders" | "customers"; id: string };

export type NoteEntry = {
  id: string;
  at: string;
  author: string;
  text: string;
  mine?: boolean;
};

export type NoteActionsProps = {
  owner: NoteOwner;
  note: Pick<NoteEntry, "id" | "text">;
  t: ToolsText["notes"];
  ui: AdminUiText;
};

export type NotesPanelProps = {
  owner: NoteOwner;
  id: string;
  title: string;
  notes: readonly NoteEntry[];
  /** `by`: "{name}, {date}". */
  t: { empty: string; by: string };
  /** The form for a new note. */
  children?: ReactNode;
};

export type MeterTone = "accent" | "warning" | "danger";

export type MeterBarProps = {
  /** 0–100; the number itself always stands next to the bar. */
  percent: number;
  tone?: MeterTone;
};

export type SaveBarProps = {
  /** A new item: Save shows before anything is typed. */
  always?: boolean;
  dirty: boolean;
  saving: boolean;
  /** "Changes saved." after a save. */
  saved: string | null;
  save: string;
  savingLabel: string;
  /** "Save and add another"; leave out where it makes no sense. */
  next?: string;
  onDiscard: () => void;
  t: AdminMessages["saveBar"];
};

export type EditorTitleProps<T extends string = string> = {
  backHref: Route<T>;
  backLabel: string;
  title: string;
  /** Badges next to the title. */
  children?: ReactNode;
};
