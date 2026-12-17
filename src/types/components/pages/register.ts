import type { SubmitHandler, UseFormReturn } from "react-hook-form";

import type {
  AuthMessages,
  RegisterContact,
  RegisterValues,
} from "@/types/forms/auth";

export type RegisterFieldsProps = {
  t: AuthMessages;
  form: UseFormReturn<RegisterValues>;
  onSubmit: SubmitHandler<RegisterValues>;
};

export type ContactTabsProps = {
  t: AuthMessages;
  value: RegisterContact;
  onChange: (contact: RegisterContact) => void;
};
