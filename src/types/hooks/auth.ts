import type { SubmitHandler, UseFormReturn } from "react-hook-form";

import type { OtpChannel, OtpTarget } from "@/types/api/auth";
import type { CodeFormValues, ContactFormValues } from "@/types/forms/auth";

// useLoginPrompt (D-230): whether this prompt shows now, and its "Not now" / ✕ action.
export type LoginPromptState = { visible: boolean; dismiss: () => void };

// The code step: where the code went (phone or email) and the resend wait.
export type OtpStep = {
  target: OtpTarget | null;
  seconds: number;
  start: (target: OtpTarget, resendAfter: number) => void;
  restart: (resendAfter: number) => void;
  clear: () => void;
};

// useOtpLogin (D-240): the contact and code forms plus their actions.
export type OtpLoginState = {
  contactForm: UseFormReturn<ContactFormValues>;
  codeForm: UseFormReturn<CodeFormValues>;
  step: OtpStep;
  channel: OtpChannel;
  setChannel: (channel: OtpChannel) => void;
  onSendCode: SubmitHandler<ContactFormValues>;
  onVerify: SubmitHandler<CodeFormValues>;
  resend: () => Promise<void>;
  changeContact: () => void;
};
