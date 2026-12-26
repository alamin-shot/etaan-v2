// The shop's own lists (plan 26 C): what staff choose from in products, orders, expenses, returns.
export const LIST_KINDS = [
  "colours",
  "size-sets",
  "product-types",
  "fits",
  "seasons",
  "order-tags",
  "expense-kinds",
  "return-reasons",
] as const;
export const CHOICE_LIMITS = {
  items: 80,
  name: 40,
  sizes: 20,
  size: 10,
} as const;
export const NEW_COLOUR = "#000000";
