import type {
  FieldValues,
  SubmitHandler,
  UseFormReturn,
} from "react-hook-form";

import type {
  CodeFormValues,
  PhoneFormValues,
  RegisterValues,
} from "@/types/forms/auth";

// useLoginPrompt (D-230): whether this prompt shows now, and its "Not now" / ✕ action.
export type LoginPromptState = { visible: boolean; dismiss: () => void };

// Code step shared by phone sign-in and phone sign-up: which number, and the resend wait.
export type OtpStep = {
  phone: string | null;
  seconds: number;
  start: (phone: string, resendAfter: number) => void;
  restart: (resendAfter: number) => void;
  clear: () => void;
};

export type FormOutcome = "idle" | "done";

// usePhoneLogin / usePhoneSignUp: the phone and code forms plus their actions.
export type PhoneLoginState = {
  phoneForm: UseFormReturn<PhoneFormValues>;
  codeForm: UseFormReturn<CodeFormValues>;
  step: OtpStep;
  onSendCode: SubmitHandler<PhoneFormValues>;
  onVerify: SubmitHandler<CodeFormValues>;
  resend: () => Promise<void>;
  changeNumber: () => void;
};

export type EmailFormState<T extends FieldValues> = {
  form: UseFormReturn<T>;
  onSubmit: SubmitHandler<T>;
};

// Forms that always get the same answer: `done` once a send went through.
export type EmailActionState<T extends FieldValues> = EmailFormState<T> & {
  done: boolean;
};

export type VerifyEmailStatus = "checking" | "invalid";

export type RegisterDone = "email" | "phone" | null;

export type RegisterState = {
  form: UseFormReturn<RegisterValues>;
  onSubmit: SubmitHandler<RegisterValues>;
  codeForm: UseFormReturn<CodeFormValues>;
  onVerify: SubmitHandler<CodeFormValues>;
  step: OtpStep;
  resend: () => Promise<void>;
  done: RegisterDone;
};
