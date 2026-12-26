import { done, ok, refuse } from "./answer.mjs";

export const PASSWORD = "Staff-demo-2026";
const ALL = ["view", "create", "edit", "delete", "export", "approve"];
const MODULES =
  "overview products categories inventory orders returns customers promotions content media settings staff audit reports seo analytics billing couriers purchases expenses bin tasks";
const OWNER = [
  ...MODULES.split(" ").flatMap((m) => ALL.map((act) => `${m}.${act}`)),
  "orders.notes",
  "customers.block",
  "orders.settle",
  "orders.cancel",
  "orders.discount",
  "billing.settle",
  "products.cost",
];
const SUPPORT = OWNER.filter((code) =>
  /^(overview|orders|products)\.view$|^(returns|customers)\.(view|edit)$|^(orders|customers)\.create$|^orders\.notes$/.test(
    code,
  ),
);
export const STAFF = {
  owner: { name: "Test Owner", permissions: OWNER },
  support: { name: "Test Support", permissions: SUPPORT },
};
const THEMES = {};
export const staffOf = (role) => ({
  id: `staff-${role}`,
  email: `${role}@staff.test`,
  role,
  theme: THEMES[role] ?? null,
  ...STAFF[role],
});
const HOUR = 3_600_000;
const tokensOf = (role) => ({
  accessToken: `access-${role}`,
  refreshToken: `refresh-${role}`,
  accessExpiresAt: Date.now() + HOUR,
  refreshExpiresAt: Date.now() + 12 * HOUR,
  remember: false,
});

/** Who asks: the role inside the made-up token. */
export function staffOfRequest(req) {
  const role = /^Bearer access-(\w+)$/.exec(req.headers.authorization)?.[1];
  return role in STAFF ? staffOf(role) : null;
}

// Sign-in without the 6-digit code (D-308), so a test is in with one form.
export const AUTH = {
  "POST /auth/login": ({ body }) => {
    const role = body.email.split("@")[0];
    // A colleague's first sign-in: the app still has to be set up.
    if (role === "new" && body.password === PASSWORD) {
      const key = "JBSWY3DPEHPK3PXP";
      return ok({
        challengeId: "challenge-for-support",
        expiresAt: Date.now() + HOUR,
        codeRequired: true,
        enroll: { key, uri: `otpauth://totp/Shop:new?secret=${key}` },
      });
    }
    return role in STAFF && body.password === PASSWORD
      ? ok({
          challengeId: `challenge-for-${role}`,
          expiresAt: Date.now() + HOUR,
          codeRequired: false,
        })
      : refuse(401, "INVALID_CREDENTIALS");
  },
  "POST /auth/verify-2fa": ({ body }) => {
    const role = body.challengeId.replace("challenge-for-", "");
    return ok({ staff: staffOf(role), tokens: tokensOf(role) });
  },
  // A token of another backend (the preview keeps the browser's cookies) is refused.
  "POST /auth/refresh": ({ body }) => {
    const role = body.refreshToken.replace("refresh-", "");
    return role in STAFF
      ? ok({ tokens: tokensOf(role) })
      : refuse(401, "REFRESH_INVALID");
  },
  "PATCH /me/preferences": ({ body, staff }) => {
    THEMES[staff.role] = body.theme;
    return ok({ staff: staffOf(staff.role) });
  },
  "POST /auth/logout": () => done,
  "POST /auth/accept-invite": ({ body }) =>
    body.token === "invite-token-for-tests"
      ? done
      : refuse(410, "INVITE_INVALID"),
  "GET /auth/me": ({ staff }) =>
    ok({
      staff,
      session: { expiresAt: new Date(Date.now() + 12 * HOUR).toISOString() },
    }),
};
