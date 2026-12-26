import type { BaseSyntheticEvent } from "react";

/** The `value` of the "Save and add another" button. */
export const SAVE_NEXT = "next";

// Was the form sent with "Save and add another"?
export const isSaveNext = (event?: BaseSyntheticEvent) => {
  const native = event?.nativeEvent;
  return (
    native instanceof SubmitEvent &&
    native.submitter?.getAttribute("value") === SAVE_NEXT
  );
};
