// What the bell tells staff (plan 25 N).
export const NOTIFICATION_KINDS = [
  "order",
  "lowStock",
  "refund",
  "payout",
  "unfinished",
  // Plan 26: a task that is due, or was given to this person.
  "task",
] as const;
export const NOTIFICATIONS_EVERY_MS = 60_000;
