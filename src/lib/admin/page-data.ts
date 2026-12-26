import "server-only";

import { notFound } from "next/navigation";

import type { Result } from "@/types/api/result";

// What a console page does with a backend answer: the data, the not-found page, or an error the
// console's error page shows ("Try again").
export function pageData<T, M>(result: Result<T, M>, what: string): T {
  if (result.ok) return result.data;
  if (result.error.status === 404) notFound();
  throw new Error(`${what} failed: ${result.error.code}`);
}
