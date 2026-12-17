import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { ErrorView } from "@/components/shared/error-view";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { THEME_STORAGE_KEY } from "@/constants/theme/themes";
import { useUiStoreBase } from "@/store/ui/ui-store";

const labels = {
  toDark: "Switch to dark theme",
  toLight: "Switch to light theme",
  row: "Dark theme",
};
const html = document.documentElement;

afterEach(() => {
  html.setAttribute("data-theme", "light");
  localStorage.clear();
  useUiStoreBase.setState({ theme: "light" });
});

describe("ThemeToggle", () => {
  it("syncs from <html>, toggles the attribute and saves the choice", () => {
    html.setAttribute("data-theme", "dark");
    render(<ThemeToggle labels={labels} />);
    const button = screen.getByRole("button", {
      name: "Switch to light theme",
    });
    fireEvent.click(button);
    expect(html).toHaveAttribute("data-theme", "light");
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe("light");
    expect(
      screen.getByRole("button", { name: "Switch to dark theme" }),
    ).toBeInTheDocument();
  });

  it("row variant is a switch; follows another tab's change", () => {
    render(<ThemeToggle variant="row" labels={labels} />);
    const sw = screen.getByRole("switch", { name: "Dark theme" });
    expect(sw).not.toBeChecked();
    act(() => {
      window.dispatchEvent(
        new StorageEvent("storage", {
          key: THEME_STORAGE_KEY,
          newValue: "dark",
        }),
      );
    });
    expect(html).toHaveAttribute("data-theme", "dark");
    expect(sw).toBeChecked();
  });
});

describe("ThemeToggle onChange (admin saves the theme, D-156)", () => {
  it("reports the new theme after toggling", () => {
    const seen: string[] = [];
    render(
      <ThemeToggle labels={labels} onChange={(theme) => seen.push(theme)} />,
    );
    fireEvent.click(
      screen.getByRole("button", { name: "Switch to dark theme" }),
    );
    expect(seen).toEqual(["dark"]);
    expect(html).toHaveAttribute("data-theme", "dark");
  });
});

describe("ErrorView", () => {
  it("page variant uses h1, section variant h2, and renders the action", () => {
    const { rerender } = render(
      <ErrorView
        title="Oops"
        description="Try later"
        action={<button>Retry</button>}
      />,
    );
    expect(
      screen.getByRole("heading", { level: 1, name: "Oops" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Retry" })).toBeInTheDocument();
    rerender(<ErrorView variant="section" title="Oops" />);
    expect(
      screen.getByRole("heading", { level: 2, name: "Oops" }),
    ).toBeInTheDocument();
  });
});
