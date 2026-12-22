import type { ReactNode } from "react";

import type { CheckoutSession, CheckoutStep } from "@/types/api/checkout";
import type { AuthMessages } from "@/types/forms/auth";
import type {
  AddressFormValues,
  CheckoutMessages,
} from "@/types/forms/checkout";
import type { CheckoutProblem, PaymentFormApi } from "@/types/hooks/checkout";
import type { TermsNoticeProps } from "@/types/components/shared/terms-notice";
import type { RawSearchParams } from "@/types/params/listing";

export type CheckoutViewProps = {
  step: CheckoutStep;
  searchParams: Promise<RawSearchParams>;
};

export type CheckoutStepsProps = { current: CheckoutStep; t: CheckoutMessages };

export type CheckoutBodyProps = CheckoutViewProps & { t: CheckoutMessages };

export type CheckoutScreenProps = {
  checkout: CheckoutSession;
  t: CheckoutMessages;
};

export type HoldTimerProps = {
  heldUntil: string;
  labels: Pick<CheckoutMessages, "holding" | "holdEnded">;
};

export type ProblemNoteProps = {
  problem: CheckoutProblem | null;
  openBag: string;
};

export type AddressFormProps = {
  checkoutId: string;
  defaultValues: AddressFormValues;
  t: CheckoutMessages;
};

export type PaymentFormProps = {
  checkoutId: string;
  /** E.164, from the saved address. */
  phone: string;
  /** Is a phone code expected? Only changes the line under the methods. */
  askCode: boolean;
  t: CheckoutMessages;
  tAuth: AuthMessages;
};

export type MethodFormProps = {
  api: PaymentFormApi;
  /** The line under the methods: what we use the phone number for. */
  phoneNote: string;
  t: CheckoutMessages;
};

export type ReviewBlockProps = {
  title: string;
  /** "Change", and the full name for screen readers. */
  changeText: string;
  changeLabel: string;
  changeStep: CheckoutStep;
  checkoutId: string;
  children: ReactNode;
};

export type ReviewActionsProps = {
  checkoutId: string;
  t: CheckoutMessages;
  /** Names of the two pages linked in the terms line. */
  links: Omit<TermsNoticeProps, "text">;
};
