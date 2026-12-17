import type { SubmitHandler, UseFormReturn } from "react-hook-form";

import type { AuthMessages, PhoneFormValues } from "@/types/forms/auth";

export type PhoneStepProps = {
  t: AuthMessages;
  form: UseFormReturn<PhoneFormValues>;
  onSendCode: SubmitHandler<PhoneFormValues>;
};
