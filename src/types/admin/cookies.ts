export type AdminCookieFlags = {
  devCookies: string | undefined;
  vercelEnv: string | undefined;
};

export type AdminCookieNames = {
  access: string;
  refresh: string;
  expiry: string;
  challenge: string;
  secure: boolean;
};
