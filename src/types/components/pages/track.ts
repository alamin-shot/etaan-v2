import type { OrderTracking } from "@/types/api/orders";
import type { OrderMessages } from "@/types/components/features/orders";
import type { AuthMessages } from "@/types/forms/auth";
import type { TrackOrderApi } from "@/types/hooks/orders";

export type TrackPromptProps = { t: OrderMessages; tAuth: AuthMessages };

export type TrackOrderProps = TrackPromptProps & {
  signInOpen: boolean;
  phone: string;
};

export type TrackFormProps = Pick<TrackOrderApi, "form" | "onSubmit"> & {
  t: OrderMessages;
};

export type TrackResultProps = {
  order: OrderTracking;
  /** The shop's number, "" until it has one. */
  phone: string;
  t: OrderMessages;
  onAgain: () => void;
};
