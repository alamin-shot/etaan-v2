import type { OauthProvider } from "@/types/auth/oauth";
import type { AuthMessages } from "@/types/forms/auth";
import type { RawSearchParams } from "@/types/params/listing";

export type DemoOauthViewProps = {
  provider: OauthProvider;
  searchParams: Promise<RawSearchParams>;
};

export type DemoOauthChoicesProps = DemoOauthViewProps & { t: AuthMessages };
