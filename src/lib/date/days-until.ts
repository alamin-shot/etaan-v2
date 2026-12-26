const DAY_MS = 86_400_000;

// Whole days from now to a moment, never below 0.
export const daysUntil = (iso: string, now = Date.now()) =>
  Math.max(0, Math.ceil((Date.parse(iso) - now) / DAY_MS));
