// The real <input> is visually hidden (sr-only peer); a drawn box follows its state through peer-* classes.
export const choiceRowClasses =
  "group relative flex min-h-11 cursor-pointer items-start gap-3 py-2.5 has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50";

export const choiceFocusClasses =
  "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-focus";

export const choiceTextClasses = "flex flex-col gap-0.5 text-sm leading-5";
