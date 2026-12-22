import { describe, expect, it } from "vitest";

import { DISALLOWED_PATHS } from "@/config/seo/robots-rules";
import { CONTENT_PAGE_SLUGS } from "@/constants/content/content-pages";
import { DEMO_ROUTE_SEGMENT } from "@/constants/demo/demo-routes";
import { isDemoEnabled } from "@/lib/demo/is-demo-enabled";
import { classifyPath } from "@/lib/routing/classify-path";

// The demo mailbox (D-229): on mocks outside production only; never indexed or listed.
describe("demo pages gate", () => {
  it("local run on mocks: on", () => {
    expect(isDemoEnabled({ MOCK_BACKEND: "true" })).toBe(true);
  });

  it("Vercel preview on mocks: on", () => {
    expect(isDemoEnabled({ MOCK_BACKEND: "true", VERCEL_ENV: "preview" })).toBe(
      true,
    );
  });

  it("any real backend: off", () => {
    expect(isDemoEnabled({ MOCK_BACKEND: "false" })).toBe(false);
    expect(
      isDemoEnabled({ MOCK_BACKEND: "false", VERCEL_ENV: "preview" }),
    ).toBe(false);
    expect(isDemoEnabled({})).toBe(false);
  });

  it("production: off, even if mocks were somehow on", () => {
    expect(
      isDemoEnabled({ MOCK_BACKEND: "true", VERCEL_ENV: "production" }),
    ).toBe(false);
    expect(
      isDemoEnabled({ MOCK_BACKEND: "false", VERCEL_ENV: "production" }),
    ).toBe(false);
  });

  it("our own server, marked as the live site: off (D-301)", () => {
    expect(isDemoEnabled({ MOCK_BACKEND: "true", APP_ENV: "production" })).toBe(
      false,
    );
  });

  it("the mailbox route is known, other demo paths are not", () => {
    expect(classifyPath("/demo/mailbox")).toBe("known");
    expect(classifyPath("/demo/other")).toBe("unknown");
  });

  it("is disallowed in robots.txt and never in the sitemap", () => {
    expect(DISALLOWED_PATHS).toContain(`/${DEMO_ROUTE_SEGMENT}/`);
    expect(CONTENT_PAGE_SLUGS.join(" ")).not.toContain(DEMO_ROUTE_SEGMENT);
  });
});
