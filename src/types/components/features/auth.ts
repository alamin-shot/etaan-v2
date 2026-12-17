import type { ReactNode } from "react";
import type { SubmitHandler, UseFormReturn } from "react-hook-form";

import type { AuthMessages, CodeFormValues } from "@/types/forms/auth";

// Frame of every auth page: one centred column, the page's h1, then the content.
export type AuthCardProps = { title: string; children: ReactNode };

// The sign-in code step (SMS or email, D-240).
export type CodeStepProps = {
  t: AuthMessages;
  form: UseFormReturn<CodeFormValues>;
  onVerify: SubmitHandler<CodeFormValues>;
  /** "We sent a code to …" above the field. */
  sentText: string;
  /** The field label, with the phone or email filled in. */
  label: string;
  /** Extra hint under the field (email: check the spam folder). */
  help?: string;
  seconds: number;
  onResend: () => void;
  /** "Change number" or "Change email". */
  changeLabel: string;
  onChange: () => void;
  /** Show "Keep me signed in" (sign-in only; hidden when adding a phone/email, D-247). */
  showRemember?: boolean;
  /** Button text while the code is checked; default "Signing in…". */
  verifyingLabel?: string;
};
