import { afterEach, describe, expect, it } from "vitest";

import { THEME_SCRIPT } from "@/constants/theme/theme-script";

function runScript() {
  // The same string the browser runs from <head>.
  new Function(THEME_SCRIPT)();
}

describe("theme script", () => {
  afterEach(() => {
    localStorage.clear();
    document.documentElement.setAttribute("data-theme", "light");
  });

  it("applies a saved dark theme", () => {
    localStorage.setItem("theme", "dark");
    runScript();
    expect(document.documentElement.dataset.theme).toBe("dark");
  });

  it("keeps the default when nothing is saved", () => {
    runScript();
    expect(document.documentElement.dataset.theme).toBe("light");
  });

  it("ignores any value other than light or dark", () => {
    localStorage.setItem("theme", '"><img src=x>');
    runScript();
    expect(document.documentElement.dataset.theme).toBe("light");
  });
});
