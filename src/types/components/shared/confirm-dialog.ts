import type { ReactNode } from "react";

import type { AdminMessages } from "@/types/forms/admin";

export type ConfirmText = AdminMessages["confirm"];

export type ConfirmDialogProps = {
  open: boolean;
  title: string;
  message: ReactNode;
  confirmLabel: string;
  closeLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
  t: ConfirmText;
  // A word the user must type before a dangerous action (e.g. "DELETE").
  requireText?: string;
  pending?: boolean;
  // Screen-reader text while the action runs, e.g. "Deleting…".
  pendingLabel?: string;
};
