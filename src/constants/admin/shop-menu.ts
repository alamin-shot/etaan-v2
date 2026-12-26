// The shop's menu and footer links (plan 26 C). Three fixed groups on top, as in the shop's design.
export const MENU_PARTS = ["men", "women", "juniors", "footer"] as const;
export const MENU_LIMITS = {
  label: 40,
  top: 8,
  columns: 8,
  links: 20,
  sale: 5,
  footerColumns: 2,
} as const;
