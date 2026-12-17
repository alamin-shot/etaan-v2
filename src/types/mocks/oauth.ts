import type { DemoOauthChoice, OauthProvider } from "@/types/auth/oauth";

// A code the demo provider page hands out (mock only): single use, 10 minutes, tied to the PKCE
// challenge it was issued for, like a real provider's authorization code.
export type MockOauthCode = {
  provider: OauthProvider;
  challenge: string;
  choice: DemoOauthChoice;
};
