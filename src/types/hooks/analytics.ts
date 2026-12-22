import type { SubmitHandler, UseFormReturn } from "react-hook-form";

import type { ConsentChoice } from "@/types/analytics/consent";
import type { ConsentFormValues } from "@/types/forms/consent";

export type ConsentApi = {
  /** Nobody has answered yet: show the banner. */
  asking: boolean;
  /** Google's script may load (not after "Reject"). */
  scriptAllowed: boolean;
  settingsOpen: boolean;
  answer: (choice: ConsentChoice) => void;
  openSettings: () => void;
  closeSettings: () => void;
};

export type ConsentSettingsApi = {
  form: UseFormReturn<ConsentFormValues>;
  onSubmit: SubmitHandler<ConsentFormValues>;
};
