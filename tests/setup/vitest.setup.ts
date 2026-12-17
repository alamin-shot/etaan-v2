import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";

// Server-only modules (e.g. the common-password list the mock backend checks) load in tests too.
vi.mock("server-only", () => ({}));

afterEach(() => {
  cleanup();
});

// jsdom has no modal <dialog> support; minimal stand-ins so components can open and close.
if (!HTMLDialogElement.prototype.showModal) {
  HTMLDialogElement.prototype.showModal = function showModal(
    this: HTMLDialogElement,
  ) {
    this.setAttribute("open", "");
  };
  HTMLDialogElement.prototype.close = function close(this: HTMLDialogElement) {
    this.removeAttribute("open");
    this.dispatchEvent(new Event("close"));
  };
}

// jsdom hides every [popover] element but has no popover API; mirror our CSS (overlays.css) so an
// open popover (data-open) is visible, which is the fallback path real older browsers take.
const popoverStyle = document.createElement("style");
popoverStyle.textContent = "[popover][data-open] { display: block; }";
document.head.append(popoverStyle);
