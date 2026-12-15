import { cacheLife } from "next/cache";

import { todayInDhaka } from "@/lib/date/iso-date";

// This year in Bangladesh ("2026"). Cached so static pages can show it (a plain `new Date()` is not
// allowed while prerendering with Cache Components).
export async function getCurrentYearCached() {
  "use cache";
  cacheLife("days");
  return todayInDhaka().slice(0, 4);
}
