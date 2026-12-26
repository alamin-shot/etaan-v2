import {
  act,
  fireEvent,
  render,
  renderHook,
  screen,
} from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { RefreshOverlay } from "@/components/features/session/RefreshOverlay";
import { Toaster } from "@/components/shared/toast";
import { useDelayedFlag } from "@/hooks/common/use-delayed-flag";
import { useSessionStoreBase } from "@/store/session/session-store";
import { useUiStoreBase } from "@/store/ui/ui-store";

afterEach(() => vi.useRealTimers());

describe("Toaster and refresh overlay (§12.5, §12.7)", () => {
  it("a pushed toast is announced and closes with its button", () => {
    render(<Toaster closeLabel="Close" />);
    act(() => useUiStoreBase.getState().pushToast("Signed out"));
    expect(screen.getByRole("status")).toHaveTextContent("Signed out");
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(screen.getByRole("status")).toHaveTextContent("");
    expect(screen.queryByRole("listitem")).toBeNull();
  });

  it("useDelayedFlag turns true only after the delay, and resets", () => {
    vi.useFakeTimers();
    const { result, rerender } = renderHook(
      ({ on }) => useDelayedFlag(on, 400),
      {
        initialProps: { on: true },
      },
    );
    act(() => vi.advanceTimersByTime(399));
    expect(result.current).toBe(false);
    act(() => vi.advanceTimersByTime(1));
    expect(result.current).toBe(true);
    rerender({ on: false });
    expect(result.current).toBe(false);
  });

  it("the overlay appears only for a refresh slower than ~400 ms, with no visible text", () => {
    vi.useFakeTimers();
    const { container } = render(<RefreshOverlay label="Loading" />);
    act(() => useSessionStoreBase.getState().startRefresh());
    expect(container).toBeEmptyDOMElement();
    act(() => vi.advanceTimersByTime(400));
    expect(screen.getByRole("status")).toBeInTheDocument();
    act(() => useSessionStoreBase.getState().endRefresh());
    expect(container).toBeEmptyDOMElement();
  });
});
