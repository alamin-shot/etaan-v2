import type { ReactNode } from "react";

import type { Route } from "next";

// Stateless login prompt (D-230): banner content, a sign-in action, "Not now" and ✕.
export type LoginPromptProps = {
  title?: string;
  text: string;
  actionLabel?: string;
  actionHref?: Route;
  dismissLabel: string;
  closeLabel: string;
  onDismiss: () => void;
  // Inline content such as the phone field on the order-success page (M8).
  children?: ReactNode;
};
