import type { SubmitHandler, UseFormReturn } from "react-hook-form";

import type { OtpChannel } from "@/types/api/auth";
import type { NameFormValues } from "@/types/forms/account";
import type { CodeFormValues, ContactFormValues } from "@/types/forms/auth";
import type { OtpStep } from "@/types/hooks/auth";

// useNameEdit (D-247): the inline name form on /account.
export type NameEditState = {
  open: boolean;
  saved: boolean;
  form: UseFormReturn<NameFormValues>;
  edit: () => void;
  cancel: () => void;
  onSave: SubmitHandler<NameFormValues>;
};

// useAddContact (D-246, D-247): add a phone or email inline: the field, then the code.
export type AddContactState = {
  channel: OtpChannel;
  open: boolean;
  added: boolean;
  contactForm: UseFormReturn<ContactFormValues>;
  codeForm: UseFormReturn<CodeFormValues>;
  step: OtpStep;
  start: () => void;
  cancel: () => void;
  onSendCode: SubmitHandler<ContactFormValues>;
  onVerify: SubmitHandler<CodeFormValues>;
  resend: () => Promise<void>;
};
