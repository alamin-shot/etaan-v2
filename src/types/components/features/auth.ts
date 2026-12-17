import type { ReactNode } from "react";
import type { SubmitHandler, UseFormReturn } from "react-hook-form";

import type { AuthMessages, CodeFormValues } from "@/types/forms/auth";

// Frame of every auth page: one centred column, the page's h1, then the content.
export type AuthCardProps = { title: string; children: ReactNode };

// The SMS code step (phone sign-in and phone sign-up).
export type CodeStepProps = {
  t: AuthMessages;
  form: UseFormReturn<CodeFormValues>;
  onVerify: SubmitHandler<CodeFormValues>;
  /** The text above the field, with the number filled in. */
  intro: string;
  seconds: number;
  onResend: () => void;
  /** "Change number": only where the number can be changed (sign-in). */
  onChangeNumber?: () => void;
  /** "Keep me signed in" under the code (sign-in only, D-237). */
  showRemember: boolean;
};

// The done/info panel of an auth flow ("Check your email", "You're all set").
export type AuthDoneProps = {
  title: string;
  text: string;
  action?: { label: string; href: "/login" };
};

export type AuthAltLinkProps = { text?: string; label: string; href: AuthHref };

export type AuthHref = "/login" | "/register" | "/forgot-password";
