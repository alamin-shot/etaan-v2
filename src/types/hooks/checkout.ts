import type { SubmitHandler, UseFormReturn } from "react-hook-form";

import type { SelectOption } from "@/types/components/ui/menu";
import type { CheckoutStep } from "@/types/api/checkout";
import type { CodeFormValues } from "@/types/forms/auth";
import type {
  AddressFormValues,
  PaymentFormValues,
} from "@/types/forms/checkout";
import type { OtpStep } from "@/types/hooks/auth";

/** Something the customer should know; `toBag` adds the way back to the bag. */
export type CheckoutProblem = { text: string; toBag: boolean };

export type StartCheckoutApi = {
  starting: boolean;
  message: string;
  start: () => void;
};

export type CheckoutNavigation = {
  /** The next screen is loading. */
  leaving: boolean;
  goTo: (step: CheckoutStep, id: string) => void;
};

export type AddressFormApi = {
  form: UseFormReturn<AddressFormValues>;
  districts: SelectOption[];
  saving: boolean;
  problem: CheckoutProblem | null;
  onSubmit: SubmitHandler<AddressFormValues>;
};

export type PaymentFormApi = {
  form: UseFormReturn<PaymentFormValues>;
  codeForm: UseFormReturn<CodeFormValues>;
  step: OtpStep;
  saving: boolean;
  problem: CheckoutProblem | null;
  onSubmit: SubmitHandler<PaymentFormValues>;
  onVerify: SubmitHandler<CodeFormValues>;
  resend: () => void;
  changeNumber: () => void;
};

export type PlaceOrderApi = {
  placing: boolean;
  /** The connection was lost: the button first asks whether the order exists. */
  unsure: boolean;
  problem: CheckoutProblem | null;
  place: () => void;
};
