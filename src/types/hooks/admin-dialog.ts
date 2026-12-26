import type {
  DefaultValues,
  FieldValues,
  SubmitHandler,
  UseFormReturn,
} from "react-hook-form";
import type { z } from "zod";

import type { Result } from "@/types/api/result";
import type {
  AdminActionInput,
  AdminActionState,
} from "@/types/hooks/admin-editor";
import type { Disclosure } from "@/types/hooks/overlay";

export type DialogFormInput<V extends FieldValues, M> = AdminActionInput & {
  /** A module-level loader (stable) and the texts its schema is built with. */
  loadSchema: (messages: M) => Promise<z.ZodType<V, V>>;
  messages: M;
  /** What the form starts with each time it opens. */
  values: DefaultValues<V>;
  save: (values: V, key: string) => Promise<Result<unknown>>;
  /** After a save, besides closing the dialog. */
  onDone?: () => void;
};

export type DialogFormState<V extends FieldValues> = {
  dialog: Disclosure;
  action: AdminActionState;
  form: UseFormReturn<V>;
  onSubmit: SubmitHandler<V>;
  open: () => void;
};
