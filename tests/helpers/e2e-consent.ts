// Every test starts as a visitor who chose "Reject": no cookie banner over the page, and no request
// to Google. Only analytics.spec.ts starts without an answer.
export const STATISTICS_REJECTED = {
  cookies: [
    {
      name: "consent",
      value: "denied",
      domain: "localhost",
      path: "/",
      expires: -1,
      httpOnly: false,
      secure: false,
      sameSite: "Lax" as const,
    },
  ],
  origins: [],
};
