import { act, renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { checkoutStoreWrapper } from "../../helpers/checkout-store-wrapper";
import { usePlaceOrder } from "@/hooks/checkout/use-place-order";
import t from "@/messages/en/checkout.json";

const api = vi.hoisted(() => ({ placeOrder: vi.fn(), status: vi.fn() }));
const router = vi.hoisted(() => ({ replace: vi.fn(), refresh: vi.fn() }));
vi.mock("next/navigation", () => ({ useRouter: () => router }));
vi.mock("@/services/checkout/checkout", () => ({
  placeOrder: api.placeOrder,
  getCheckoutStatus: api.status,
}));

const no = (status: number, code: string) => ({
  ok: false,
  error: { status, code, message: "", isNetwork: status === 0 },
});
const placed = { ok: true, data: { orderId: "ord_1" } };
const known = (orderId: string | null) => ({ ok: true, data: { orderId } });
const mount = () => {
  const { wrapper } = checkoutStoreWrapper();
  return renderHook(() => usePlaceOrder("co_1", t), { wrapper });
};
const press = async (hook: ReturnType<typeof mount>) => {
  await act(async () => hook.result.current.place());
  await waitFor(() => expect(api.placeOrder).toHaveBeenCalled());
};
const keys = () => api.placeOrder.mock.calls.map(([, key]) => key);

beforeEach(() => vi.resetAllMocks());

// "Place order" on a bad day (§18.8, §18.10).
describe("usePlaceOrder", () => {
  it("a double tap sends one order and opens it", async () => {
    api.placeOrder.mockResolvedValue(placed);
    const hook = mount();
    await act(async () => {
      hook.result.current.place();
      hook.result.current.place();
    });
    await waitFor(() => expect(router.replace).toHaveBeenCalled());
    expect(api.placeOrder).toHaveBeenCalledTimes(1);
    expect(router.replace).toHaveBeenCalledWith("/order/ord_1/success");
    expect(hook.result.current.placing).toBe(true);
  });

  it("answer lost, but the order exists: opens the order", async () => {
    api.placeOrder.mockResolvedValue(no(0, "NETWORK_ERROR"));
    api.status.mockResolvedValue(known("ord_1"));
    await press(mount());
    await waitFor(() =>
      expect(router.replace).toHaveBeenCalledWith("/order/ord_1/success"),
    );
  });

  it("answer lost, no order: says so and tries again with the same key", async () => {
    api.placeOrder.mockResolvedValue(no(502, "BAD_GATEWAY"));
    api.status.mockResolvedValue(known(null));
    const hook = mount();
    await press(hook);
    await waitFor(() =>
      expect(hook.result.current.problem?.text).toBe(t.notPlaced),
    );
    await press(hook);
    expect(new Set(keys()).size).toBe(1);
  });

  it("nobody can tell: the button asks first, and sends nothing until it knows", async () => {
    api.placeOrder.mockResolvedValue(no(0, "NETWORK_ERROR"));
    api.status.mockResolvedValue(no(0, "NETWORK_ERROR"));
    const hook = mount();
    await press(hook);
    await waitFor(() => expect(hook.result.current.unsure).toBe(true));
    expect(hook.result.current.problem?.text).toBe(t.offline);
    await press(hook);
    expect(api.placeOrder).toHaveBeenCalledTimes(1);
  });

  it("a clear refusal explains itself, refreshes the page and gets a new key", async () => {
    api.placeOrder.mockResolvedValue(no(409, "PRICE_CHANGED"));
    const hook = mount();
    await press(hook);
    expect(hook.result.current.problem?.text).toBe(t.priceChanged);
    expect(router.refresh).toHaveBeenCalled();
    await press(hook);
    expect(new Set(keys()).size).toBe(2);
  });
});
