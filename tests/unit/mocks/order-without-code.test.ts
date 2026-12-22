import { describe, expect, it } from "vitest";

import { dataOf } from "../../helpers/mock-admin";
import {
  checkoutCall,
  openCheckout,
  TEST_ADDRESS,
} from "../../helpers/mock-checkout";
import { TEST_MOCK_SETTINGS } from "../../helpers/mock-router";
import { createMockRouter } from "@/mocks/router";
import type { CheckoutSession } from "@/types/api/checkout";

describe("cash on delivery at launch", () => {
  it("without an SMS service the review opens without a code (D-300)", async () => {
    const router = createMockRouter({
      ...TEST_MOCK_SETTINGS,
      phoneCodes: false,
    });
    const { session, checkout } = await openCheckout();
    const put = (step: "address" | "payment-method", body: object) =>
      checkoutCall(
        session,
        "PUT",
        `/checkout/${checkout.id}/${step}`,
        body,
        router,
      );
    await put("address", TEST_ADDRESS);
    const saved = await put("payment-method", { method: "cod" });
    expect(dataOf<CheckoutSession>(saved.body).step).toBe("review");
  });
});
