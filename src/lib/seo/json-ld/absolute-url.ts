import { publicEnv } from "@/config/env-public";

// "/c/men" → "https://example.com/c/men" (schema.org wants absolute URLs).
export function absoluteUrl(path: string) {
  return new URL(path, publicEnv.NEXT_PUBLIC_SITE_URL).toString();
}
