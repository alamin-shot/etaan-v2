// Auth cookie names (Part 3 §1): access token, refresh token, non-secret expiry stamp.
export const AUTH_COOKIE = {
  access: "at",
  refresh: "rt",
  expiry: "sx",
} as const;
