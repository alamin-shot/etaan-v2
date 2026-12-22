import type { SubmitHandler, UseFormReturn } from "react-hook-form";

import type { OrderTracking } from "@/types/api/orders";
import type { CodeFormValues } from "@/types/forms/auth";
import type { TrackFormValues } from "@/types/forms/orders";
import type { OtpStep } from "@/types/hooks/auth";

export type OrderSignInApi = {
  visible: boolean;
  step: OtpStep;
  codeForm: UseFormReturn<CodeFormValues>;
  sending: boolean;
  error: string;
  send: () => void;
  onVerify: SubmitHandler<CodeFormValues>;
  changeNumber: () => void;
  dismiss: () => void;
};

export type TrackOrderApi = {
  form: UseFormReturn<TrackFormValues>;
  order: OrderTracking | null;
  onSubmit: SubmitHandler<TrackFormValues>;
  again: () => void;
};
