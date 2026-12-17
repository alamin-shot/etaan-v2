import type { ReactNode } from "react";

import type { OtpChannel, User } from "@/types/api/auth";
import type { AuthMessages } from "@/types/forms/auth";
import type { AddContactState, NameEditState } from "@/types/hooks/account";

// /account (D-247).
export type AccountTextProps = { t: AuthMessages };

// One row: its label, the current value (or "Not added"), an optional "Verified" badge, and the
// row's own action or inline form underneath.
export type AccountRowProps = {
  label: string;
  value: string | null;
  t: AuthMessages;
  verified?: boolean;
  children?: ReactNode;
};

export type NameRowProps = { t: AuthMessages; user: User };

export type ContactRowProps = {
  t: AuthMessages;
  channel: OtpChannel;
  value: string | null;
  verified: boolean;
};

export type NameFormProps = { t: AuthMessages; edit: NameEditState };

export type AddContactFormProps = { t: AuthMessages; add: AddContactState };
