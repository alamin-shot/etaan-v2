import type { FormEventHandler } from "react";
import type { SubmitHandler, UseFormReturn } from "react-hook-form";
import type { z } from "zod";

import type { Messages } from "@/types/i18n/messages";
import type { createSearchSchema } from "@/validations/search-form-schema";

export type SearchSchemaMessages = { tooShort: string };

export type SearchValues = z.infer<ReturnType<typeof createSearchSchema>>;

export type SearchLabels = Omit<
  Messages["search"],
  "start" | "resultsFor" | "nothingTitle" | "nothingText"
> & { close: string };

export type SearchFormOptions = {
  tooShort: string;
  /** Text already in the field (search page). */
  initial?: string;
  onSubmitted?: () => void;
};

export type SearchFormState = {
  form: UseFormReturn<SearchValues>;
  onSubmit: SubmitHandler<SearchValues>;
};

export type SearchFieldProps = SearchFormState & {
  labels: Pick<SearchLabels, "title" | "field" | "submit">;
  onInput?: FormEventHandler<HTMLInputElement>;
  className?: string;
};

export type SearchPageFormProps = {
  labels: Pick<SearchLabels, "title" | "field" | "submit" | "tooShort">;
};
