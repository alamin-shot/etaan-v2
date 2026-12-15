// Records the mock keeps in its store (never sent to the browser as-is; see toPublicUser).
export type MockUserRecord = {
  id: string;
  firstName: string;
  lastName: string;
  email: string | null;
  phone: string | null;
  emailVerified: boolean;
  phoneVerified: boolean;
  passwordHash: string | null;
  acceptedTermsAt: string | null;
  createdAt: string;
};

// A seeded demo account: the record plus its plain demo password (mock data only, documented).
export type DemoUser = Omit<MockUserRecord, "passwordHash"> & {
  password: string | null;
};

export type AccessTokenRecord = {
  userId: string;
  familyId: string;
  expiresAt: number;
};

// One refresh token; `usedAt` is set when it is rotated, so a second use is detected as reuse.
// `rotatedTo` keeps the pair it was rotated to, returned again within the 10 s grace window.
export type RefreshTokenRecord = {
  userId: string;
  familyId: string;
  expiresAt: number;
  remember: boolean;
  usedAt: number | null;
  rotatedTo: IssuedTokens | null;
};

// A login session ("family"): all tokens rotated from one sign-in. Revoked on reuse or reset.
export type TokenFamilyRecord = { userId: string; revoked: boolean };

// What a sign-in or refresh hands to the cookie step (batch 2). Times are epoch ms.
export type IssuedTokens = {
  accessToken: string;
  refreshToken: string;
  accessExpiresAt: number;
  refreshExpiresAt: number;
  remember: boolean;
};

export type RefreshOutcome =
  | { ok: true; tokens: IssuedTokens; userId: string }
  | { ok: false; reason: "invalid" | "expired" | "reused" };
