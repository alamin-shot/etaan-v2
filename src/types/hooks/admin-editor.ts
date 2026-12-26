import type {
  DefaultValues,
  FieldValues,
  Path,
  SubmitHandler,
  UseFormReturn,
} from "react-hook-form";
import type { z } from "zod";

import type { Result } from "@/types/api/result";
import type { AdminUiText } from "@/types/components/shared/admin-editor";

// Sentences per backend error code ("CODE_TAKEN": "…").
export type ProblemTexts = Readonly<Record<string, string>>;

/** What a save sends besides the values: the version staff saw and a key against double saves. */
export type SaveMeta = { version: number; key: string };

export type AdminEditorInput<
  V extends FieldValues,
  R extends { version: number },
  M,
> = {
  initial: DefaultValues<V>;
  version: number;
  /** A module-level loader (stable) and the texts its schema is built with. */
  loadSchema: (messages: M) => Promise<z.ZodType<V, V>>;
  messages: M;
  save: (values: V, meta: SaveMeta) => Promise<Result<R>>;
  /** The saved item as form values, so "unsaved changes" starts again from it. */
  toForm: (saved: R) => V;
  problems: ProblemTexts;
  /** The field that shows a code's sentence; the others show above the form. */
  fields?: Partial<Record<string, Path<V>>>;
  /** Instead of reloading the page's data, e.g. to open the new item. */
  onSaved?: (saved: R) => void;
  ui: AdminUiText;
};

export type AdminEditorState<V extends FieldValues> = {
  form: UseFormReturn<V>;
  onSubmit: SubmitHandler<V>;
  notice: string | null;
  stale: boolean;
  dirty: boolean;
  saving: boolean;
  discard: () => void;
  reload: () => void;
};

export type FormListState = {
  items: readonly { id: string }[];
  add: (item: object) => void;
  move: (from: number, to: number) => void;
  remove: (index: number) => void;
  error?: string;
};

export type AdminActionInput = { problems: ProblemTexts; ui: AdminUiText };

export type AdminActionState = {
  pending: boolean;
  error: string | null;
  clear: () => void;
  /** Runs one change; the page then shows the new state (`refresh`: false for a question that
   * changes nothing). `done` closes the dialog. */
  run: (
    work: (key: string) => Promise<Result<unknown>>,
    done?: () => void,
    refresh?: boolean,
  ) => void;
};

export type ActionKeyState = {
  current: () => string;
  /** A clear answer (saved or refused) ends the try; a lost connection keeps its key. */
  settle: (result: Result<unknown>) => void;
};
