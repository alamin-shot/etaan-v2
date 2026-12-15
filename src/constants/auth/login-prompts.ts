// Login prompts (D-230, plan 14 §12). One per page view; a dismissed prompt stays hidden 7 days.
export const LOGIN_PROMPT_IDS = [
  "order-success",
  "cart-points",
  "track-order",
] as const;

export const PROMPT_DISMISS_MS = 7 * 24 * 60 * 60 * 1000;

// localStorage key of the persisted `promptDismissals` slice (non-personal: prompt id → time).
export const PROMPT_STORAGE_KEY = "etaan-prompts";
