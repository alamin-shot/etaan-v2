import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { useBulkSelection } from "@/hooks/admin/common/use-bulk-selection";
import { useListParams } from "@/hooks/admin/common/use-list-params";

const replace = vi.fn();
let search = "q=tee&status=active&page=3&sort=name";
vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace }),
  usePathname: () => "/products",
  useSearchParams: () => new URLSearchParams(search),
}));

// A2 batch 2: list view state in the URL (§13.4) and ticked rows in the admin ui store.
describe("admin list hooks", () => {
  beforeEach(() => {
    replace.mockClear();
    search = "q=tee&status=active&page=3&sort=name";
  });

  it("a filter change keeps the other params and goes back to page 1", () => {
    const { result } = renderHook(() => useListParams());
    expect(result.current.value("status")).toBe("active");
    expect(result.current.sort).toEqual({ id: "name", direction: "asc" });
    act(() => result.current.set("status", "draft"));
    expect(replace).toHaveBeenLastCalledWith(
      "/products?q=tee&status=draft&sort=name",
      { scroll: false },
    );
  });

  it("paging keeps the page; sorting flips direction; clearing removes filters", () => {
    const { result } = renderHook(() => useListParams());
    act(() => result.current.set("page", "4"));
    expect(replace).toHaveBeenLastCalledWith(
      "/products?q=tee&status=active&page=4&sort=name",
      { scroll: false },
    );
    act(() => result.current.toggleSort("name"));
    expect(replace).toHaveBeenLastCalledWith(
      "/products?q=tee&status=active&sort=-name",
      { scroll: false },
    );
    act(() => result.current.clear(["q", "status"]));
    expect(replace).toHaveBeenLastCalledWith("/products?sort=name", {
      scroll: false,
    });
  });

  it("ticked rows: one, the whole page, and empty again for a new list", () => {
    const { result, rerender } = renderHook(
      ({ key }) => useBulkSelection(key),
      { initialProps: { key: "page-1" } },
    );
    act(() => result.current.toggle("p1"));
    expect(result.current.count).toBe(1);
    act(() => result.current.toggleAll(["p1", "p2"]));
    expect([...result.current.selected]).toEqual(["p1", "p2"]);
    act(() => result.current.toggleAll(["p1", "p2"]));
    expect(result.current.count).toBe(0);
    act(() => result.current.toggle("p3"));
    rerender({ key: "page-2" });
    expect(result.current.count).toBe(0);
  });
});
