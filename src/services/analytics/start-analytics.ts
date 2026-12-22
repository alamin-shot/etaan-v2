import { gtag } from "./gtag";
import { GA_ID } from "@/config/analytics";
import { readConsent } from "@/lib/analytics/consent-cookie";
import { safePageUrl } from "@/lib/analytics/safe-page-url";

let started = false;

// Prepares Google's tag once. False = nothing may be sent: no ID, or the visitor said no. Before an
// answer, only cookieless pings without identifiers leave the browser (D-107). Ads are always off.
export function startAnalytics() {
  const choice = readConsent();
  if (!GA_ID || choice === "denied") return false;
  if (started) return true;
  started = true;
  gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: choice ?? "denied",
  });
  gtag("js", new Date());
  gtag("config", GA_ID, {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_location: safePageUrl(location.href),
    page_referrer: document.referrer ? safePageUrl(document.referrer) : "",
  });
  return true;
}
