import { CODE_PATTERN, MAX_CODES_PER_FACET } from "@/constants/catalog/listing";

// "red,navy,RED,bad value" → ["red", "navy"]: lowercase, valid codes only, no duplicates. Sizes keep
// their case ("XL", "2-3Y"): that is how the API writes them.
export function parseCodeList(
  value: string | undefined,
  keepCase = false,
): string[] {
  if (!value) return [];
  const codes = value
    .split(",")
    .map((code) => (keepCase ? code.trim() : code.trim().toLowerCase()))
    .filter((code) => CODE_PATTERN.test(code));
  return [...new Set(codes)].slice(0, MAX_CODES_PER_FACET);
}
