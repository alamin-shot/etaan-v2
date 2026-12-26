export type StepState = "done" | "current" | "todo" | "problem";

export type StepLineItem = {
  id: string;
  label: string;
  /** Small text under the step, e.g. when it happened. */
  note?: string;
  state: StepState;
  /** Where things are now. */
  now: boolean;
};

export type StepLineProps = {
  /** Name of the list for screen readers. */
  label: string;
  steps: readonly StepLineItem[];
};
