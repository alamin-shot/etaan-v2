import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { SaveBar } from "@/components/shared/admin/SaveBar";
import admin from "@/messages/en/admin.json";
import type { SaveBarProps } from "@/types/components/shared/admin-panel";

const show = (props: Partial<SaveBarProps>) => {
  const onDiscard = vi.fn();
  render(
    <SaveBar
      dirty={false}
      saving={false}
      saved={null}
      save="Save changes"
      savingLabel="Saving…"
      onDiscard={onDiscard}
      t={admin.saveBar}
      {...props}
    />,
  );
  return onDiscard;
};
const save = () => screen.queryByRole("button", { name: "Save changes" });

describe("SaveBar (D-310)", () => {
  it("shows no button while nothing changed", () => {
    show({});
    expect(save()).toBeNull();
    expect(screen.getByRole("status")).toBeEmptyDOMElement();
  });

  it("unsaved changes: says so, saves and discards", () => {
    const onDiscard = show({ dirty: true, saved: "Changes saved." });
    expect(screen.getByRole("status")).toHaveTextContent("Unsaved changes");
    expect(save()).toHaveAttribute("type", "submit");
    fireEvent.click(screen.getByRole("button", { name: "Discard" }));
    expect(onDiscard).toHaveBeenCalledOnce();
  });

  it("after a save only the message stays; a new item always shows Save", () => {
    show({ saved: "Changes saved." });
    expect(screen.getByRole("status")).toHaveTextContent("Changes saved.");
    expect(save()).toBeNull();
    show({ always: true });
    expect(save()).toBeInTheDocument();
  });
});
