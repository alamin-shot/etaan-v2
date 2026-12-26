/** What a template can fill in, written as {name}. */
export const MESSAGE_FIELDS = [
  "name",
  "number",
  "total",
  "toPay",
  "courier",
  "tracking",
] as const;
export const MESSAGE_LIMITS = { name: 40, text: 600 } as const;
