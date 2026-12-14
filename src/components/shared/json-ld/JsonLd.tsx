import { serializeJsonLd } from "@/lib/seo/json-ld/serialize-json-ld";
import type { JsonLdProps } from "@/types/seo/json-ld";

// Structured data for search engines (D-040). Approved use of dangerouslySetInnerHTML (D-106): the
// data is our own typed object and serializeJsonLd escapes "<", so nothing can break out of the tag.
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
