// The env values that decide whether demo pages exist (raw strings, as in process.env).
export type DemoEnvFlags = {
  MOCK_BACKEND?: string;
  VERCEL_ENV?: string;
  APP_ENV?: string;
};
