import type { JsonLdThing } from "@/types/seo/json-ld";

// JSON's escape for "<": a backslash, then "u003c" (built from parts so no tool turns it back into
// a real "<"). The browser then never sees a "<" inside the tag.
const ESCAPED_LESS_THAN = `${String.fromCharCode(92)}u003c`;

// JSON for a <script type="application/ld+json">. "<" is escaped so text such as "</script>" in a
// product name can never close the tag (D-106).
export function serializeJsonLd(data: JsonLdThing) {
  return JSON.stringify({ "@context": "https://schema.org", ...data }).replace(
    /</g,
    ESCAPED_LESS_THAN,
  );
}
