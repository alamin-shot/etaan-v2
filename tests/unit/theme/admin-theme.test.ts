import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ADMIN_THEME_SCRIPT } from "@/constants/theme/admin-theme-script";
import { readAdminTheme, showAdminTheme } from "@/lib/admin/theme/admin-theme";

const html = document.documentElement;
const deviceIs = (theme: "light" | "dark") =>
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: query === `(prefers-color-scheme: ${theme})`,
  }));
const runScript = () => new Function(ADMIN_THEME_SCRIPT)();

beforeEach(() => {
  deviceIs("dark");
  html.setAttribute("data-theme", "dark");
});
afterEach(() => {
  vi.unstubAllGlobals();
  localStorage.clear();
  html.setAttribute("data-theme", "light");
});

describe("admin theme script (D-273)", () => {
  it("stays dark when nothing, or something unknown, is saved", () => {
    runScript();
    expect(html.dataset.theme).toBe("dark");
    localStorage.setItem("admin-theme", '"><img src=x>');
    runScript();
    expect(html.dataset.theme).toBe("dark");
  });

  it("applies light, and ignores the shop's key", () => {
    localStorage.setItem("theme", "light");
    runScript();
    expect(html.dataset.theme).toBe("dark");
    localStorage.setItem("admin-theme", "light");
    runScript();
    expect(html.dataset.theme).toBe("light");
  });

  it("system follows the device", () => {
    localStorage.setItem("admin-theme", "system");
    deviceIs("light");
    runScript();
    expect(html.dataset.theme).toBe("light");
    deviceIs("dark");
    runScript();
    expect(html.dataset.theme).toBe("dark");
  });
});

describe("admin theme helpers", () => {
  it("read a valid choice only, else dark", () => {
    expect(readAdminTheme()).toBe("dark");
    localStorage.setItem("admin-theme", "system");
    expect(readAdminTheme()).toBe("system");
    localStorage.setItem("admin-theme", "blue");
    expect(readAdminTheme()).toBe("dark");
  });

  it("show the device's theme for system", () => {
    deviceIs("light");
    showAdminTheme("system");
    expect(html.dataset.theme).toBe("light");
    showAdminTheme("dark");
    expect(html.dataset.theme).toBe("dark");
  });
});
