import { act, renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";

import { authStoreWrapper } from "../../helpers/auth-store-wrapper";
import {
  PROMPT_DISMISS_MS,
  PROMPT_STORAGE_KEY,
} from "@/constants/auth/login-prompts";
import { useLoginPrompt } from "@/hooks/auth/use-login-prompt";
import { isPromptDismissed } from "@/lib/auth/is-prompt-dismissed";
import { useUiStoreBase } from "@/store/ui/ui-store";

const mount = (id: "cart-points" | "track-order", anonymous = true) => {
  const { store, wrapper } = authStoreWrapper();
  if (anonymous) store.getState().setAnonymous();
  return renderHook(() => useLoginPrompt(id), { wrapper });
};

// A new page load: memory starts empty, localStorage keeps what was saved.
const reload = (saved: string) => {
  useUiStoreBase.setState({ activePrompt: null, promptDismissals: {} });
  localStorage.setItem(PROMPT_STORAGE_KEY, saved);
};

beforeEach(() => {
  localStorage.clear();
  useUiStoreBase.setState({ activePrompt: null, promptDismissals: {} });
});

describe("login prompts (D-230)", () => {
  it("7-day rule", () => {
    expect(isPromptDismissed(null, 0)).toBe(false);
    expect(isPromptDismissed(0, PROMPT_DISMISS_MS - 1)).toBe(true);
    expect(isPromptDismissed(0, PROMPT_DISMISS_MS)).toBe(false);
  });

  it("anonymous visitor sees it; never a signed-in or unknown visitor", async () => {
    const shown = mount("cart-points");
    await waitFor(() => expect(shown.result.current.visible).toBe(true));
    shown.unmount();
    const hidden = mount("cart-points", false);
    await act(async () => undefined);
    expect(hidden.result.current.visible).toBe(false);
  });

  it("at most one prompt per page view", async () => {
    const first = mount("cart-points");
    const second = mount("track-order");
    await waitFor(() => expect(first.result.current.visible).toBe(true));
    expect(second.result.current.visible).toBe(false);
  });

  it("not while typing: waits for the field to lose focus", async () => {
    const input = document.createElement("input");
    document.body.append(input);
    const prompt = mount("cart-points");
    await waitFor(() => expect(prompt.result.current.visible).toBe(true));
    act(() => input.focus());
    expect(prompt.result.current.visible).toBe(false);
    act(() => input.blur());
    await waitFor(() => expect(prompt.result.current.visible).toBe(true));
    input.remove();
  });

  it("dismissed → hidden, still hidden after a reload, back after 7 days", async () => {
    const prompt = mount("cart-points");
    await waitFor(() => expect(prompt.result.current.visible).toBe(true));
    act(() => prompt.result.current.dismiss());
    expect(prompt.result.current.visible).toBe(false);
    expect(localStorage.getItem(PROMPT_STORAGE_KEY)).toContain("cart-points");
    prompt.unmount();
    reload(localStorage.getItem(PROMPT_STORAGE_KEY) ?? "");
    const reloaded = mount("cart-points");
    await act(async () => undefined);
    expect(reloaded.result.current.visible).toBe(false);
    reloaded.unmount();
    const old = Date.now() - PROMPT_DISMISS_MS - 1;
    reload(
      JSON.stringify({
        state: { promptDismissals: { "cart-points": old } },
        version: 1,
      }),
    );
    const later = mount("cart-points");
    await waitFor(() => expect(later.result.current.visible).toBe(true));
  });

  it("Esc dismisses a visible prompt", async () => {
    const prompt = mount("cart-points");
    await waitFor(() => expect(prompt.result.current.visible).toBe(true));
    act(() =>
      document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" })),
    );
    expect(prompt.result.current.visible).toBe(false);
  });
});
