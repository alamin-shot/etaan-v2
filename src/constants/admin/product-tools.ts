// Import from a CSV file (plan 25 M).
export const IMPORT_NEEDED = [
  "name",
  "category",
  "type",
  "price_taka",
  "colours",
  "sizes",
  "description",
] as const;
export const IMPORT_COLUMNS = [
  ...IMPORT_NEEDED,
  "compare_at_taka",
  "fit",
  "season",
  "age_group",
] as const;
export const IMPORT_LIMITS = {
  rows: 100,
  fileBytes: 1_000_000,
  /** One import as JSON; under the 1 MB a Server Function takes. */
  bodyBytes: 800_000,
} as const;
export const CSV_INPUT_TYPES = [".csv", "text/csv"] as const;

// Labels on one print page.
export const PRODUCT_LABELS_MAX = 500;

export const COLLECTION_LIMITS = { name: 80, items: 100 } as const;
