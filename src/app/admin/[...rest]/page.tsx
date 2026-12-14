import { notFound } from "next/navigation";

// Only ever renders a 404, so instant-navigation validation does not apply.
export const instant = false;

// Catch-all for unknown admin URLs so they render admin/not-found.tsx.
export default function UnknownAdminRoutePage() {
  notFound();
}
