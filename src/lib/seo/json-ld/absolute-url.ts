import { publicEnv } from "@/config/env-public";

// "/en/c/men" → "https://example.com/en/c/men" (schema.org wants absolute URLs).
export function absoluteUrl(path: string) {
  return new URL(path, publicEnv.NEXT_PUBLIC_SITE_URL).toString();
}
