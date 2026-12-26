import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { usePaletteSearch } from "@/hooks/admin/palette/use-palette-search";
import admin from "@/messages/en/admin.json";

const searchOrders = vi.fn();
const searchProducts = vi.fn();
let codes = ["orders.view", "products.view"];
vi.mock("@/services/admin/search", () => ({
  searchOrders: (q: string) => searchOrders(q),
  searchProducts: (q: string) => searchProducts(q),
}));
vi.mock("@/hooks/admin/common/use-permission", () => ({
  usePermission: () => (code: string) => codes.includes(code),
}));

const product = (name: string) => ({
  ok: true,
  data: {
    items: [{ id: name, name, category: { name: "Tees" }, status: "active" }],
  },
});
const wait = (ms = 300) => act(() => vi.advanceTimersByTimeAsync(ms));

// Ctrl K finds orders and products (plan 24 batch B).
describe("usePaletteSearch", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    searchOrders
      .mockReset()
      .mockResolvedValue({ ok: true, data: { items: [] } });
    searchProducts.mockReset().mockResolvedValue(product("Tee"));
    codes = ["orders.view", "products.view"];
  });
  afterEach(() => vi.useRealTimers());
  const start = () => renderHook(() => usePaletteSearch(admin)).result;

  it("waits for three letters and a pause; words never ask for orders", async () => {
    const result = start();
    act(() => result.current.search("te"));
    expect(result.current.status).toBe("idle");
    act(() => result.current.search("tee"));
    expect(result.current.status).toBe("searching");
    await wait();
    expect(searchProducts).toHaveBeenCalledExactlyOnceWith("tee");
    expect(searchOrders).not.toHaveBeenCalled();
    expect(result.current.items.map((item) => item.label)).toEqual(["Tee"]);
  });

  it("a role without the permission never asks", async () => {
    codes = ["products.view"];
    const result = start();
    act(() => result.current.search("ET-123"));
    await wait();
    expect(searchOrders).not.toHaveBeenCalled();
    expect(searchProducts).toHaveBeenCalledOnce();
  });

  it("a slow answer to an older text is dropped", async () => {
    let answer: (value: unknown) => void = () => {};
    searchProducts.mockReturnValueOnce(
      new Promise((resolve) => (answer = resolve)),
    );
    const result = start();
    act(() => result.current.search("old"));
    await wait();
    act(() => result.current.search("new"));
    await wait();
    await act(async () => answer(product("Old")));
    expect(result.current.items.map((item) => item.label)).toEqual(["Tee"]);
  });

  it("says when a search failed", async () => {
    searchProducts.mockResolvedValue({ ok: false });
    const result = start();
    act(() => result.current.search("tee"));
    await wait();
    expect(result.current.status).toBe("failed");
  });
});
