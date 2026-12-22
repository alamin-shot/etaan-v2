import { gtag } from "./gtag";
import { startAnalytics } from "./start-analytics";
import { GA_ID } from "@/config/analytics";
import { clearGaCookies } from "@/lib/analytics/clear-ga-cookies";
import { writeConsent } from "@/lib/analytics/consent-cookie";
import type { ConsentChoice } from "@/types/analytics/consent";

// Remembers the answer and tells Google's tag at once. After "no" the tag is switched off and its
// cookies are removed; the next page doesn't load it at all.
export function saveConsent(choice: ConsentChoice) {
  writeConsent(choice);
  if (!GA_ID) return;
  window[`ga-disable-${GA_ID}`] = choice === "denied";
  if (choice === "denied") return clearGaCookies();
  startAnalytics();
  gtag("consent", "update", { analytics_storage: "granted" });
}
