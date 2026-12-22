import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/config/analytics", () => ({ GA_ID: "G-TEST" }));

const load = async () => {
  vi.resetModules();
  const { trackEvent } = await import("@/services/analytics/track-event");
  const { saveConsent } = await import("@/services/analytics/save-consent");
  return { trackEvent, saveConsent };
};
const queue = () =>
  (window.dataLayer ?? []).map((command) => Object.values(Object(command)));
const view = { name: "page_view", params: {} } as const;

beforeEach(() => {
  delete window.dataLayer;
  document.cookie = "consent=; Max-Age=0; Path=/";
  document.cookie = "_ga=; Max-Age=0; Path=/";
  window["ga-disable-G-TEST"] = undefined;
  history.replaceState(null, "", "/order/ord_1/success?cid=co_9&utm_source=fb");
});

describe("trackEvent (D-046, D-107)", () => {
  it("before an answer: storage denied, ads always denied, private parts removed", async () => {
    (await load()).trackEvent(view);
    const [consent, , config, event] = queue();
    expect(consent).toEqual([
      "consent",
      "default",
      {
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
        analytics_storage: "denied",
      },
    ]);
    expect(config?.[2]).toMatchObject({ send_page_view: false });
    expect(event?.[2]).toEqual({
      page_location: `${location.origin}/order/:id/success?utm_source=fb`,
    });
    expect(JSON.stringify(queue())).not.toMatch(/ord_1|co_9/);
  });

  it("after Reject nothing is queued, and Google's cookies are gone", async () => {
    const { trackEvent, saveConsent } = await load();
    document.cookie = "_ga=GA1.1.1; Path=/";
    saveConsent("denied");
    trackEvent(view);
    expect(queue()).toEqual([]);
    expect(document.cookie).toBe("consent=denied");
    expect(window["ga-disable-G-TEST"]).toBe(true);
  });

  it("Accept is remembered and tells the tag; a later no stops it", async () => {
    const { trackEvent, saveConsent } = await load();
    trackEvent(view);
    saveConsent("granted");
    expect(queue().at(-1)).toEqual([
      "consent",
      "update",
      { analytics_storage: "granted" },
    ]);
    saveConsent("denied");
    const before = queue().length;
    trackEvent(view);
    expect(queue()).toHaveLength(before);
  });
});
