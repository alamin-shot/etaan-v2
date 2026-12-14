import { notFound } from "next/navigation";

// Only ever renders a 404, so instant-navigation validation does not apply.
export const instant = false;

// Catch-all for unknown storefront URLs so they render our own [locale]/not-found.tsx.
export default function UnknownRoutePage() {
  notFound();
}
