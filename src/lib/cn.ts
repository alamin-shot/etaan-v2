import { clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

import type { ClassValue } from "clsx";

// Our own radius names (tokens-roles.css), so a later rounded-* class replaces an earlier one.
const twMerge = extendTailwindMerge({
  extend: { theme: { radius: ["control", "card", "tick", "badge"] } },
});

// Joins class names and lets later Tailwind classes win over earlier ones.
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
