import type { ReactNode } from "react";
import type { SubmitHandler, UseFormReturn } from "react-hook-form";

import type { OtpChannel } from "@/types/api/auth";
import type { OauthProvider } from "@/types/auth/oauth";
import type { RawSearchParams } from "@/types/params/listing";
import type { AuthMessages, ContactFormValues } from "@/types/forms/auth";

export type ChannelTabsProps = {
  t: AuthMessages;
  value: OtpChannel;
  onChange: (channel: OtpChannel) => void;
};

export type ContactStepProps = {
  t: AuthMessages;
  form: UseFormReturn<ContactFormValues>;
  channel: OtpChannel;
  onChannelChange: (channel: OtpChannel) => void;
  onSendCode: SubmitHandler<ContactFormValues>;
};

export type OauthButtonListProps = {
  t: AuthMessages;
  providers: OauthProvider[];
  /** The raw `returnTo` query value; checked before use. */
  returnTo?: unknown;
};

export type OauthButtonsProps = {
  t: AuthMessages;
  providers: OauthProvider[];
  searchParams: Promise<RawSearchParams>;
};

// Holds the sign-in form while a silent renewal decides (D-248, D-249).
export type LoginGateProps = { children: ReactNode };
