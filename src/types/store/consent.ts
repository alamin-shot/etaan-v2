import type { ConsentChoice } from "@/types/analytics/consent";

export type ConsentState = {
  /** "loading" until the cookie was read; "unset" = nobody has answered yet. */
  choice: ConsentChoice | "unset" | "loading";
  settingsOpen: boolean;
};

export type ConsentActions = {
  setChoice: (choice: Exclude<ConsentState["choice"], "loading">) => void;
  openSettings: () => void;
  closeSettings: () => void;
};

export type ConsentStore = ConsentState & ConsentActions;
