import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { BOT_PROTECTED_ROUTES } from "@/config/security/bot-protected-routes";
import { botLevel } from "@/lib/security/bot-level";
import { withBotCheck } from "@/lib/security/with-bot-check";

const paths = () => BOT_PROTECTED_ROUTES.map(({ path }) => path);
const fixed = paths();

describe("bot checks on the page a call is posted to (D-297)", () => {
  beforeEach(() => {
    vi.stubGlobal("window", { location: { pathname: "/p/oxford-shirt" } });
  });
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("protects the current page only while a Basic call runs", async () => {
    const during = await withBotCheck("/checkout/sessions", async () =>
      paths(),
    );
    expect(during).toEqual([...fixed, "/p/oxford-shirt"]);
    expect(paths()).toEqual(fixed);
  });

  it("cleans up after a failed call, and leaves other calls alone", async () => {
    const failed = withBotCheck("/newsletter/subscribe", () =>
      Promise.reject(new Error("offline")),
    );
    await expect(failed).rejects.toThrow("offline");
    expect(paths()).toEqual(fixed);
    expect(await withBotCheck("/cart/items", async () => paths())).toEqual(
      fixed,
    );
  });

  it("the browser's path can raise the level, never lower it", () => {
    expect(botLevel("basic", "/login")).toBe("deepAnalysis");
    expect(botLevel("basic", "/p/oxford-shirt")).toBe("basic");
    expect(botLevel("deepAnalysis", "/p/oxford-shirt")).toBe("deepAnalysis");
    expect(botLevel("deepAnalysis", null)).toBe("deepAnalysis");
  });
});
