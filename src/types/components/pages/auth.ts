import type { RawSearchParams } from "@/types/params/listing";
import type { AuthMessages } from "@/types/forms/auth";

// Every auth page part gets the `auth` texts from its server parent.
export type AuthTextProps = { t: AuthMessages };

export type LoginViewProps = { searchParams: Promise<RawSearchParams> };

export type LoginNoticeProps = AuthTextProps & {
  searchParams: Promise<RawSearchParams>;
};
