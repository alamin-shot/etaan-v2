// Categories minimum (L3, D-268): text limits shared by the form and the API checks.
export const CATEGORY_LIMITS = {
  name: 60,
  description: 1000,
  seoTitle: 60,
  seoDescription: 160,
} as const;

// "full": shop categories under a group (create, slug, reorder, hide, delete-if-empty).
// "text": audiences, groups, age groups and collections (name, description, SEO only).
export const CATEGORY_SCOPES = ["full", "text"] as const;
export const CATEGORY_MOVES = ["up", "down"] as const;
