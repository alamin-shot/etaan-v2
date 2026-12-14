import { act, fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { describe, expect, it } from "vitest";

import { Modal } from "@/components/ui/modal";

function Harness() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>
        Size guide
      </button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Size guide"
        closeLabel="Close"
      >
        <p>Chart</p>
      </Modal>
    </>
  );
}

describe("Modal", () => {
  it("opens, locks page scroll, closes on Esc and returns focus to the trigger", async () => {
    render(<Harness />);
    const trigger = screen.getByRole("button", { name: "Size guide" });
    trigger.focus();
    fireEvent.click(trigger);

    const dialog = screen.getByRole("dialog", { name: "Size guide" });
    expect(dialog).toHaveAttribute("open");
    expect(document.documentElement).toHaveAttribute("data-scroll-locked");

    await act(async () => {
      fireEvent(dialog, new Event("cancel", { cancelable: true }));
    });
    expect(dialog).not.toHaveAttribute("open");
    expect(document.documentElement).not.toHaveAttribute("data-scroll-locked");
    expect(trigger).toHaveFocus();
  });

  it("closes from its close button", async () => {
    render(<Harness />);
    fireEvent.click(screen.getByRole("button", { name: "Size guide" }));
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Close" }));
    });
    expect(screen.getByRole("dialog", { hidden: true })).not.toHaveAttribute(
      "open",
    );
  });
});
