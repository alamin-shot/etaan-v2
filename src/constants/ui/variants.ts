// Variant and size names for ui/ components (Part 2d catalogue); types derive from these.
export const SIZES = ["sm", "md", "lg"] as const;

export const LOADER_VARIANTS = ["fullscreen", "section", "inline"] as const;

export const SKELETON_VARIANTS = ["text", "rect", "circle"] as const;

export const BADGE_VARIANTS = [
  "neutral",
  "sale",
  "new",
  "low-stock",
  "out-of-stock",
  "success",
  "warning",
  "pill-success",
  "pill-warning",
  "pill-neutral",
] as const;

export const CARD_VARIANTS = ["plain", "outlined", "elevated"] as const;

export const CARD_PADDINGS = ["none", "sm", "md", "lg"] as const;

export const PRICE_TAG_VARIANTS = ["default", "sale", "large"] as const;

export const BUTTON_VARIANTS = [
  "primary",
  "secondary",
  "outline",
  "ghost",
  "link",
  "danger",
] as const;

export const FIELD_STATES = ["default", "error"] as const;

export const RADIO_GROUP_VARIANTS = ["default", "cards"] as const;

export const SWATCH_VARIANTS = ["colour", "size", "pill"] as const;

export const STEPPER_VARIANTS = ["default", "compact"] as const;

export const MODAL_VARIANTS = ["center", "fullscreen-mobile"] as const;

// "auto" (default, D-206): bottom sheet below md, right panel from md up.
export const DRAWER_SIDES = ["auto", "left", "right", "bottom", "nav"] as const;

export const CLOSE_POSITIONS = ["end", "start"] as const;

export const TOOLTIP_SIDES = ["top", "bottom"] as const;

export const TABS_VARIANTS = ["underline", "pills"] as const;

export const ACCORDION_VARIANTS = ["single", "multiple"] as const;

export const PAGINATION_VARIANTS = ["numbers", "simple"] as const;

export const RATING_VARIANTS = ["display", "input"] as const;

export const SLIDER_VARIANTS = ["single", "range"] as const;

export const CAROUSEL_VARIANTS = ["gallery", "rail", "gallery-grid"] as const;
